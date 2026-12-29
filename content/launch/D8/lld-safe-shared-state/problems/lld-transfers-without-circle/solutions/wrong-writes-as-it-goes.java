import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

interface Account {
    int number();

    void lock();

    void unlock();

    long balance();

    void setBalance(long amount);
}

class Move {
    final Account from, to;
    final long amount;

    Move(Account from, Account to, long amount) {
        this.from = from;
        this.to = to;
        this.amount = amount;
    }
}

class TransferDesk {
    boolean transfer(Account from, Account to, long amount) {
        return settle(List.of(new Move(from, to, amount)));
    }

    boolean settle(List<Move> moves) {
        List<Account> touched = new ArrayList<>();
        for (Move m : moves) {
            touched.add(m.from);
            touched.add(m.to);
        }
        Collection<Account> held = lockAll(touched);
        try {
            Map<Account, Long> left = new HashMap<>();
            for (Account a : held) left.put(a, a.balance());
            for (Move m : moves) {
                if (m.from == m.to || left.get(m.from) < m.amount) return false;
                left.merge(m.from, -m.amount, Long::sum);
                left.merge(m.to, m.amount, Long::sum);
                m.from.setBalance(left.get(m.from));
                m.to.setBalance(left.get(m.to));
            }
            return true;
        } finally {
            for (Account a : held) a.unlock();
        }
    }

    long total(List<Account> accounts) {
        Collection<Account> held = lockAll(accounts);
        try {
            long sum = 0;
            for (Account a : held) sum += a.balance();
            return sum;
        } finally {
            for (Account a : held) a.unlock();
        }
    }

    // Each account once, always in the order of the numbers.
    private Collection<Account> lockAll(List<Account> accounts) {
        Map<Integer, Account> inOrder = new TreeMap<>();
        for (Account a : accounts) inOrder.put(a.number(), a);
        for (Account a : inOrder.values()) a.lock();
        return inOrder.values();
    }
}

// ---- The program around your classes. ----
class BankAccount implements Account {
    static final Runnable IDLE = () -> {};
    static volatile Runnable onLock = IDLE, onUnlock = IDLE, onBalance = IDLE;

    private static final Object GATE = new Object();
    private static final Map<Thread, BankAccount> WANTS = new HashMap<>();

    private final int number;
    private long money;
    private Thread owner;
    private int depth;

    BankAccount(int number, long money) {
        this.number = number;
        this.money = money;
    }

    public int number() { return number; }

    public void lock() {
        Thread me = Thread.currentThread();
        synchronized (GATE) {
            while (owner != null && owner != me) {
                WANTS.put(me, this);
                for (BankAccount a = this; a != null && a.owner != null; a = WANTS.get(a.owner)) {
                    if (a.owner == me) Main.stop("STUCK");
                }
                try {
                    GATE.wait();
                } catch (InterruptedException e) {
                    throw new IllegalStateException(e);
                }
            }
            WANTS.remove(me);
            owner = me;
            depth++;
        }
        onLock.run();
    }

    public void unlock() {
        synchronized (GATE) {
            if (owner != Thread.currentThread()) Main.stop("unlocked");
            if (--depth == 0) owner = null;
            GATE.notifyAll();
        }
        onUnlock.run();
    }

    public long balance() {
        if (!mine()) Main.stop("unlocked");
        onBalance.run();
        return money;
    }

    public void setBalance(long amount) {
        if (!mine()) Main.stop("unlocked");
        money = amount;
    }

    private boolean mine() {
        synchronized (GATE) {
            return owner == Thread.currentThread();
        }
    }

    /** For the program only: the balance when nobody works on it. */
    long atRest() {
        synchronized (GATE) {
            if (owner != null) Main.stop("left locked");
            return money;
        }
    }
}

public class Main {
    static final StringBuffer OUT = new StringBuffer();
    static final TransferDesk DESK = new TransferDesk();
    static final Map<Integer, BankAccount> ACCOUNTS = new LinkedHashMap<>();
    static long patience = 1500;

    static void stop(String why) {
        System.out.println(OUT + why);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    // Waits until each of these threads has met us, has ended, or waits for a lock.
    static void settle(Collection<Thread> others, Set<Thread> met) {
        long end = System.nanoTime() + 300_000_000L;
        for (int calm = 0; calm < 3 && System.nanoTime() < end; ) {
            boolean still = true;
            for (Thread t : others) {
                Thread.State s = t.getState();
                still &= met.contains(t) || s != Thread.State.NEW && s != Thread.State.RUNNABLE;
            }
            calm = still ? calm + 1 : 0;
            LockSupport.parkNanos(200_000);
        }
    }

    static String word(boolean yes) { return yes ? "yes" : "no"; }

    static List<Boolean> run(List<Thread> crowd, List<Callable<Boolean>> works) throws InterruptedException {
        Boolean[] said = new Boolean[works.size()];
        for (int i = 0; i < said.length; i++) {
            int at = i;
            crowd.add(new Thread(() -> {
                try {
                    said[at] = works.get(at).call();
                } catch (Exception e) {
                    said[at] = false;
                }
            }));
        }
        for (Thread t : crowd) t.start();
        for (Thread t : crowd) t.join();
        return Arrays.asList(said);
    }

    /** All at once; each thread waits after its first lock until the others hold one too. */
    static List<Boolean> clash(List<Callable<Boolean>> works) throws InterruptedException {
        List<Thread> crowd = new ArrayList<>();
        Set<Thread> met = ConcurrentHashMap.newKeySet();
        BankAccount.onLock = () -> {
            if (met.add(Thread.currentThread())) settle(crowd, met);
        };
        List<Boolean> said = run(crowd, works);
        BankAccount.onLock = BankAccount.IDLE;
        return said;
    }

    static String ring(long x) throws InterruptedException {
        List<BankAccount> all = new ArrayList<>(ACCOUNTS.values());
        List<Callable<Boolean>> works = new ArrayList<>();
        for (int i = 0; i < all.size(); i++) {
            if (all.get(i).atRest() < x) return "skip";
            Move move = new Move(all.get(i), all.get((i + 1) % all.size()), x);
            works.add(() -> DESK.settle(List.of(move)));
        }
        return "" + Collections.frequency(clash(works), true);
    }

    static String pair(Account a, Account b, Account c, Account d, long x) throws InterruptedException {
        CountDownLatch bell = new CountDownLatch(2);
        AtomicInteger both = new AtomicInteger();
        Set<Thread> rang = ConcurrentHashMap.newKeySet();
        BankAccount.onBalance = () -> {
            if (!rang.add(Thread.currentThread())) return;
            bell.countDown();
            try {
                if (bell.await(patience, TimeUnit.MILLISECONDS)) both.incrementAndGet();
            } catch (InterruptedException e) {
                throw new IllegalStateException(e);
            }
        };
        List<Boolean> said = run(new ArrayList<>(), List.of(() -> DESK.transfer(a, b, x), () -> DESK.transfer(c, d, x)));
        BankAccount.onBalance = BankAccount.IDLE;
        if (both.get() != 2) patience = 1;
        return (both.get() == 2 ? "together " : "in turn ") + word(said.get(0)) + " " + word(said.get(1));
    }

    static String audit(Account a, Account b, long x) throws InterruptedException {
        boolean[] moved = {false};
        Thread mover = new Thread(() -> moved[0] = DESK.transfer(b, a, x));
        Thread me = Thread.currentThread();
        BankAccount.onUnlock = () -> {
            if (Thread.currentThread() != me || mover.getState() != Thread.State.NEW) return;
            mover.start();
            settle(List.of(mover), Set.of());
        };
        long sum = DESK.total(List.of(a, b));
        BankAccount.onUnlock = BankAccount.IDLE;
        if (mover.getState() == Thread.State.NEW) mover.start();
        mover.join();
        return sum + " " + word(moved[0]);
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        for (int q = in.nextInt(); q > 0; q--) {
            String op = in.next();
            if (op.equals("open")) {
                int number = in.nextInt();
                ACCOUNTS.put(number, new BankAccount(number, in.nextLong()));
                continue;
            }
            String said;
            if (op.equals("move")) {
                said = word(DESK.transfer(next(in), next(in), in.nextLong()));
            } else if (op.equals("settle")) {
                List<Move> moves = new ArrayList<>();
                for (int k = in.nextInt(); k > 0; k--) moves.add(new Move(next(in), next(in), in.nextLong()));
                said = word(DESK.settle(moves));
            } else if (op.equals("show")) {
                said = "" + next(in).atRest();
            } else if (op.equals("total")) {
                List<Account> all = new ArrayList<>(ACCOUNTS.values());
                all.add(all.get(0));
                said = "" + DESK.total(all);
            } else if (op.equals("cross")) {
                BankAccount a = next(in), b = next(in);
                long x = in.nextLong(), y = in.nextLong();
                if (a.atRest() < x || b.atRest() < y) {
                    said = "skip";
                } else {
                    List<Boolean> two = clash(List.of(() -> DESK.transfer(a, b, x), () -> DESK.transfer(b, a, y)));
                    said = word(two.get(0)) + " " + word(two.get(1));
                }
            } else if (op.equals("ring")) {
                said = ring(in.nextLong());
            } else if (op.equals("pair")) {
                said = pair(next(in), next(in), next(in), next(in), in.nextLong());
            } else {
                said = audit(next(in), next(in), in.nextLong());
            }
            for (BankAccount a : ACCOUNTS.values()) a.atRest();
            OUT.append(said).append('\n');
        }
        System.out.print(OUT);
    }

    static BankAccount next(In in) throws IOException { return ACCOUNTS.get(in.nextInt()); }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

import java.io.*;
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static volatile Thread pausing;
    static volatile boolean onGet, afterWrite, done;
    static volatile CountDownLatch paused, release;

    static void pause() {
        done = true;
        paused.countDown();
        try {
            release.await(2, TimeUnit.SECONDS);
        } catch (InterruptedException ignored) {
        }
    }

    static class Book {
        private final long[] money;

        Book(long[] money) {
            this.money = money;
        }

        long get(int a) {
            long v = money[a];
            if (Thread.currentThread() == pausing && !done && onGet) pause();
            return v;
        }

        void set(int a, long value) {
            boolean mine = Thread.currentThread() == pausing && !done && !onGet;
            if (mine && !afterWrite) pause();
            money[a] = value;
            if (mine && afterWrite) pause();
        }
    }

    static class PostBank {
        private final Book book;
        private final int n;
        private final Object[] locks = new Object[9];

        PostBank(Book book, int n) {
            for (int i = 0; i < 9; i++) locks[i] = new Object();
            this.book = book;
            this.n = n;
        }

        void deposit(int a, long x) {
            synchronized (locks[a]) {
                book.set(a, book.get(a) + x);
            }
        }

        boolean transfer(int from, int to, long x) {
            synchronized (locks[from]) {
                long have = book.get(from);
                if (have < x) return false;
                book.set(from, have - x);
                book.set(to, book.get(to) + x);
                return true;
            }
        }

        synchronized long audit() {
            long sum = 0;
            for (int a = 1; a <= n; a++) sum += book.get(a);
            return sum;
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        System.exit(0);
    }

    static class Clerk extends Thread {
        final PostBank bank;
        final String[] p;
        volatile String answer = "crash";

        Clerk(PostBank bank, String request) {
            this.bank = bank;
            this.p = request.trim().split(" ");
            setDaemon(true);
        }

        @Override
        public void run() {
            try {
                if (p[0].equals("D")) {
                    bank.deposit(Integer.parseInt(p[1]), Long.parseLong(p[2]));
                    answer = "ok";
                } else if (p[0].equals("T")) {
                    boolean yes = bank.transfer(Integer.parseInt(p[1]), Integer.parseInt(p[2]), Long.parseLong(p[3]));
                    answer = yes ? "yes" : "no";
                } else {
                    answer = String.valueOf(bank.audit());
                }
            } catch (Throwable e) {
                answer = "crash";
            }
        }

        boolean quiet() {
            State s = getState();
            return s == State.BLOCKED || s == State.WAITING || s == State.TIMED_WAITING || s == State.TERMINATED;
        }
    }

    static void round(PostBank bank, String line) throws InterruptedException {
        int bar = line.indexOf('|');
        Clerk first = new Clerk(bank, line.substring(0, bar));
        Clerk second = new Clerk(bank, line.substring(bar + 1));
        onGet = first.p[0].equals("A");
        afterWrite = second.p[0].equals("A");
        done = false;
        paused = new CountDownLatch(1);
        release = new CountDownLatch(1);
        pausing = first;
        long end = System.nanoTime() + 1_500_000_000L;
        first.start();
        while (paused.getCount() > 0 && first.getState() != Thread.State.TERMINATED) {
            if (System.nanoTime() > end) stuck();
            Thread.yield();
        }
        second.start();
        int calm = 0;
        while (calm < 2) {
            if (System.nanoTime() > end) stuck();
            if (second.quiet()) calm++;
            else calm = 0;
            Thread.sleep(0, 200000);
        }
        release.countDown();
        first.join(1500);
        second.join(1500);
        if (first.isAlive() || second.isAlive()) stuck();
        OUT.append(first.answer).append(' ').append(second.answer).append('\n');
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] head = in.readLine().trim().split(" ");
        int n = Integer.parseInt(head[0]);
        int q = Integer.parseInt(head[1]);
        long[] money = new long[n + 1];
        String[] start = in.readLine().trim().split(" ");
        for (int a = 1; a <= n; a++) money[a] = Long.parseLong(start[a - 1]);
        PostBank bank = new PostBank(new Book(money), n);
        for (int i = 0; i < q; i++) round(bank, in.readLine());
        OUT.append("book:");
        for (int a = 1; a <= n; a++) OUT.append(' ').append(money[a]);
        OUT.append('\n');
        System.out.print(OUT);
    }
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

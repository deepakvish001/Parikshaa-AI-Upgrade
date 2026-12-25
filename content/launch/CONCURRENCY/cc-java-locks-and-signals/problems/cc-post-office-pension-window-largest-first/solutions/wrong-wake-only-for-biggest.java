import java.io.*;
import java.lang.management.*;
import java.util.*;

public class Main {
    static final StringBuilder OUT = new StringBuilder();
    static final ThreadMXBean BEAN = ManagementFactory.getThreadMXBean();

    static class Ledger {
        private final List<Integer> ids = Collections.synchronizedList(new ArrayList<>());

        void paid(int id) {
            ids.add(id);
        }
    }

    static class Window {
        private final List<int[]> line = new ArrayList<>();
        private final Ledger ledger;
        private int cash;

        Window(int cash, Ledger ledger) {
            this.cash = cash;
            this.ledger = ledger;
        }

        private int[] pick() {
            int[] best = null;
            for (int[] c : line) {
                if (c[1] <= cash && (best == null || c[1] > best[1])) best = c;
            }
            return best;
        }

        synchronized void withdraw(int id, int amount) throws InterruptedException {
            int[] me = {id, amount};
            line.add(me);
            while (pick() != me) wait();
            line.remove(me);
            cash -= amount;
            ledger.paid(id);
            notifyAll();
        }

        synchronized void deposit(int x) {
            cash += x;
            int most = 0;
            for (int[] c : line) most = Math.max(most, c[1]);
            if (most <= cash) notifyAll();
        }
    }

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        System.exit(0);
    }

    static class Customer extends Thread {
        final Window window;
        final int id, amount;
        volatile boolean crashed;

        Customer(Window window, int id, int amount) {
            this.window = window;
            this.id = id;
            this.amount = amount;
            setDaemon(true);
        }

        @Override
        public void run() {
            try {
                window.withdraw(id, amount);
            } catch (Throwable e) {
                crashed = true;
            }
        }

        long waits() {
            ThreadInfo info = BEAN.getThreadInfo(getId());
            return info == null ? -1 : info.getWaitedCount();
        }
    }

    static boolean calm(List<Customer> live) {
        for (Customer c : live) {
            Thread.State s = c.getState();
            if (s != Thread.State.TERMINATED && s != Thread.State.WAITING) return false;
        }
        return true;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] head = in.readLine().trim().split(" ");
        long cash = Long.parseLong(head[0]);
        int q = Integer.parseInt(head[1]);
        Ledger ledger = new Ledger();
        Window window = new Window((int) cash, ledger);
        List<Customer> live = new ArrayList<>();
        List<int[]> expected = new ArrayList<>(); // amounts of those who should still be waiting
        int ids = 0, shown = 0, due = 0;
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            int value = Integer.parseInt(p[1]);
            Customer fresh = null;
            if (p[0].equals("W")) {
                fresh = new Customer(window, ++ids, value);
                expected.add(new int[]{value});
                live.add(fresh);
            } else {
                cash += value;
            }
            // how many payments a right window makes now, so that we know how long to wait
            while (true) {
                int[] best = null;
                for (int[] e : expected) if (e[0] <= cash && (best == null || e[0] > best[0])) best = e;
                if (best == null) break;
                expected.remove(best);
                cash -= best[0];
                due++;
            }
            long end = System.nanoTime() + 1_500_000_000L;
            if (fresh != null) {
                fresh.start();
            } else {
                Thread van = new Thread(() -> window.deposit(value));
                van.setDaemon(true);
                van.start();
                van.join(1500);
                if (van.isAlive()) stuck();
            }
            while (!(ledger.ids.size() >= due && calm(live))) {
                if (System.nanoTime() > end) stuck();
                Thread.yield();
            }
            // wake every sleeper once and wait until each has slept again or left
            Map<Customer, Long> before = new HashMap<>();
            for (Customer c : live) if (c.isAlive()) before.put(c, c.waits());
            synchronized (window) {
                window.notifyAll();
            }
            end = System.nanoTime() + 1_500_000_000L;
            for (Map.Entry<Customer, Long> e : before.entrySet()) {
                Customer c = e.getKey();
                while (!(c.getState() == Thread.State.TERMINATED
                        || (c.getState() == Thread.State.WAITING && c.waits() > e.getValue()))) {
                    if (System.nanoTime() > end) stuck();
                    Thread.yield();
                }
            }
            while (!calm(live)) {
                if (System.nanoTime() > end) stuck();
                Thread.yield();
            }
            boolean crashed = false;
            for (Iterator<Customer> it = live.iterator(); it.hasNext(); ) {
                Customer c = it.next();
                if (c.crashed) crashed = true;
                if (!c.isAlive()) it.remove();
            }
            OUT.append("paid");
            int now = ledger.ids.size();
            if (now == shown) OUT.append(" none");
            for (; shown < now; shown++) OUT.append(' ').append(ledger.ids.get(shown));
            OUT.append(" waiting ").append(live.size()).append('\n');
            if (crashed) {
                OUT.append("crash\n");
                break;
            }
        }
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

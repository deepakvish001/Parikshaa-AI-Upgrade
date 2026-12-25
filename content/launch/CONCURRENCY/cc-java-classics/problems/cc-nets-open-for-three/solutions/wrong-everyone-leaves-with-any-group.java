import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class NetGate {
        private int batters = 0;
        private int bowlers = 0;

        synchronized int batter() throws InterruptedException {
            int group = batters / 2 + 1;
            batters++;
            notifyAll();
            int seen = formed() < group ? formed() : -1;
            while (seen >= 0 && formed() == seen) wait();
            return formed();
        }

        synchronized int bowler() throws InterruptedException {
            bowlers++;
            int group = bowlers;
            notifyAll();
            int seen = formed() < group ? formed() : -1;
            while (seen >= 0 && formed() == seen) wait();
            return formed();
        }

        private int formed() {
            return Math.min(batters / 2, bowlers);
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void settle(List<Thread> all, BooleanSupplier reached) throws InterruptedException {
        long end = System.nanoTime() + 1_500_000_000L;
        int calm = 0;
        while (calm < 3) {
            boolean ok = reached.getAsBoolean();
            for (Thread t : all) {
                Thread.State s = t.getState();
                if (s == Thread.State.RUNNABLE || s == Thread.State.NEW) ok = false;
            }
            calm = ok ? calm + 1 : 0;
            if (System.nanoTime() > end) stuck();
            Thread.sleep(2);
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        NetGate gate = new NetGate();
        List<Thread> all = new ArrayList<>();
        ConcurrentLinkedQueue<int[]> returned = new ConcurrentLinkedQueue<>();
        List<Integer> batters = new ArrayList<>();
        List<Integer> bowlers = new ArrayList<>();
        int formed = 0, inside = 0;
        for (int i = 1; i <= q; i++) {
            boolean bowler = in.next().equals("W");
            final int id = i;
            Thread t = new Thread(() -> {
                try {
                    int g = bowler ? gate.bowler() : gate.batter();
                    returned.add(new int[] {id, g});
                } catch (InterruptedException x) {
                    stuck();
                }
            });
            t.setDaemon(true);
            all.add(t);
            (bowler ? bowlers : batters).add(i);
            t.start();
            final List<Thread> due = new ArrayList<>();
            if (Math.min(batters.size() / 2, bowlers.size()) > formed) {
                due.add(all.get(batters.get(2 * formed) - 1));
                due.add(all.get(batters.get(2 * formed + 1) - 1));
                due.add(all.get(bowlers.get(formed) - 1));
                formed++;
            }
            settle(all, () -> {
                for (Thread x : due) if (x.isAlive()) return false;
                return true;
            });
            List<int[]> back = new ArrayList<>(returned);
            returned.clear();
            back.sort((a, b) -> a[0] - b[0]);
            inside += back.size();
            OUT.append(back.isEmpty() ? "wait" : "in");
            for (int[] b : back) OUT.append(' ').append(b[0]).append(':').append(b[1]);
            OUT.append('\n');
        }
        OUT.append("left ").append(q - inside).append('\n');
        System.out.print(OUT);
        System.out.flush();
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

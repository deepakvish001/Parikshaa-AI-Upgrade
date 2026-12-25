import java.io.*;
import java.util.*;
import java.util.function.*;

public class Main {
    static class Merger {
        private int topA, topB;
        private boolean shownA, shownB, doneA, doneB;

        synchronized void first(int[] a, IntConsumer out) throws InterruptedException {
            for (int x : a) {
                topA = x;
                shownA = true;
                notifyAll();
                while (!(doneB || (shownB && x <= topB))) wait();
                out.accept(x);
                shownA = false;
            }
            doneA = true;
            notifyAll();
        }

        synchronized void second(int[] b, IntConsumer out) throws InterruptedException {
            for (int x : b) {
                topB = x;
                shownB = true;
                notifyAll();
                while (!(doneA || (shownA && x < topA))) wait();
                out.accept(x);
                shownB = false;
            }
            doneB = true;
            notifyAll();
        }
    }

    interface Job {
        void run(Merger merger, IntConsumer out) throws InterruptedException;
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        System.exit(0);
    }

    static Thread sorter(Merger merger, String name, Job job, List<String> calls) {
        Thread t = new Thread(() -> {
            try {
                job.run(merger, x -> calls.add(name + x));
            } catch (Throwable e) {
                calls.add(name + "crash");
            }
        });
        t.setDaemon(true);
        return t;
    }

    static void run(int[] a, int[] b, boolean firstStarts) throws InterruptedException {
        Merger merger = new Merger();
        List<String> calls = Collections.synchronizedList(new ArrayList<>());
        Thread one = sorter(merger, "A", (s, out) -> s.first(a, out), calls);
        Thread two = sorter(merger, "B", (s, out) -> s.second(b, out), calls);
        Thread lead = firstStarts ? one : two;
        Thread follow = firstStarts ? two : one;
        lead.start();
        // let the leader go as far as it can on its own
        long alone = System.nanoTime() + 300_000_000L;
        int calm = 0;
        while (calm < 3 && System.nanoTime() < alone) {
            Thread.State s = lead.getState();
            if (s == Thread.State.WAITING || s == Thread.State.BLOCKED || s == Thread.State.TERMINATED) calm++;
            else calm = 0;
            Thread.sleep(0, 200000);
        }
        follow.start();
        one.join(700);
        two.join(700);
        if (one.isAlive() || two.isAlive()) stuck();
        OUT.append(calls.isEmpty() ? "-" : String.join(" ", calls)).append('\n');
    }

    static int[] codes(BufferedReader in) throws IOException {
        String[] p = in.readLine().trim().split(" ");
        int[] v = new int[Integer.parseInt(p[0])];
        for (int i = 0; i < v.length; i++) v[i] = Integer.parseInt(p[i + 1]);
        return v;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int[] a = codes(in);
        int[] b = codes(in);
        run(a, b, true);
        run(a, b, false);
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

import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.lang.management.*;

class Gate {
    private static volatile Thread[] racers;
    private static volatile int[] rank;
    private static final Set<Thread> arrived = ConcurrentHashMap.newKeySet();

    // Holds a racing thread here until every other racer is here too, is blocked by a lock this thread holds, or has ended.
    // Threads that are here leave one at a time, in the order of their rank.
    static void pause() {
        Thread[] r = racers;
        if (r == null) return;
        Thread me = Thread.currentThread();
        int mine = Arrays.asList(r).indexOf(me);
        if (mine < 0 || !arrived.add(me)) return;
        ThreadMXBean bean = ManagementFactory.getThreadMXBean();
        long end = System.nanoTime() + 1_500_000_000L;
        int[] parked = new int[r.length];
        while (true) {
            boolean go = true;
            for (int j = 0; j < r.length && go; j++) {
                if (j == mine || r[j].getState() == Thread.State.TERMINATED) continue;
                ThreadInfo info = bean.getThreadInfo(r[j].getId());
                if (info != null && info.getLockOwnerId() == me.getId()) continue;
                if (arrived.contains(r[j])) go = rank[j] > rank[mine];
                // A thread parked for a while on a lock without an owner (a semaphore) cannot arrive before we leave.
                else go = r[j].getState() == Thread.State.WAITING && ++parked[j] >= 25;
            }
            if (go) return;
            if (System.nanoTime() > end) fail();
            try {
                Thread.sleep(1);
            } catch (InterruptedException e) {
                fail();
            }
        }
    }

    static void fail() {
        System.out.println("the threads got stuck");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void race(Runnable[] jobs, int[] order) throws InterruptedException {
        Thread[] r = new Thread[jobs.length];
        for (int i = 0; i < jobs.length; i++) {
            r[i] = new Thread(jobs[i], "racer-" + i);
            r[i].setDaemon(true);
        }
        arrived.clear();
        rank = order;
        racers = r;
        for (Thread t : r) t.start();
        for (Thread t : r) {
            t.join(3000);
            if (t.isAlive()) fail();
        }
        racers = null;
    }
}

class SpeedBoard {
    private final AtomicInteger best = new AtomicInteger();

    void report(int speed) {
        while (true) {
            int old = best.get();
            if (speed <= old) return;
            Gate.pause();
            best.compareAndSet(old, speed);
            return;
        }
    }

    int fastest() {
        return best.get();
    }

    void reset() {
        best.set(0);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        SpeedBoard board = new SpeedBoard();
        StringBuilder out = new StringBuilder();
        int rush = 0;
        while (q-- > 0) {
            int kind = in.nextInt();
            if (kind == 1) {
                board.report(in.nextInt());
            } else if (kind == 2) {
                int m = in.nextInt();
                int[] speed = new int[m];
                for (int i = 0; i < m; i++) speed[i] = in.nextInt();
                // The guns write in rising order of speed in one rush and in falling order in the next.
                Integer[] at = new Integer[m];
                for (int i = 0; i < m; i++) at[i] = i;
                int dir = rush++ % 2 == 0 ? 1 : -1;
                Arrays.sort(at, (a, b) -> dir * Integer.compare(speed[a], speed[b]));
                int[] order = new int[m];
                for (int i = 0; i < m; i++) order[at[i]] = i;
                Runnable[] jobs = new Runnable[m];
                for (int i = 0; i < m; i++) {
                    int s = speed[i];
                    jobs[i] = () -> board.report(s);
                }
                Gate.race(jobs, order);
            } else {
                board.reset();
            }
            out.append(board.fastest()).append('\n');
        }
        System.out.print(out);
        System.out.flush();
        System.exit(0);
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

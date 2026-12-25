import java.io.*;
import java.lang.management.*;
import java.util.*;

public class Main {
    static class Trolley {
        private final ArrayDeque<Integer> sacks = new ArrayDeque<>();
        private final int room;

        Trolley(int c) {
            room = c;
        }

        synchronized void put(int weight) throws InterruptedException {
            while (sacks.size() == room) wait();
            sacks.addLast(weight);
            notifyAll();
        }

        synchronized int take() throws InterruptedException {
            while (sacks.isEmpty()) wait();
            int weight = sacks.pollFirst();
            notifyAll();
            return weight;
        }
    }

    static final ThreadMXBean BEAN = ManagementFactory.getThreadMXBean();
    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("stuck");
        System.exit(0);
    }

    static class Job extends Thread {
        final boolean porter;
        final int weight;
        final Trolley trolley;
        volatile int got = -1;
        volatile boolean failed = false;

        Job(Trolley trolley, boolean porter, int weight) {
            this.trolley = trolley;
            this.porter = porter;
            this.weight = weight;
            setDaemon(true);
        }

        @Override
        public void run() {
            try {
                if (porter) trolley.put(weight);
                else got = trolley.take();
            } catch (Throwable e) {
                failed = true;
            }
        }

        boolean done() {
            return getState() == Thread.State.TERMINATED;
        }

        boolean asleep() {
            return getState() == Thread.State.WAITING;
        }

        long waits() {
            ThreadInfo info = BEAN.getThreadInfo(getId());
            return info == null ? -1 : info.getWaitedCount();
        }
    }

    static int finished(List<Job> live) {
        int n = 0;
        for (Job j : live) if (j.done()) n++;
        return n;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] first = in.readLine().trim().split(" ");
        int c = Integer.parseInt(first[0]);
        int q = Integer.parseInt(first[1]);
        Trolley trolley = new Trolley(c);
        List<Job> live = new ArrayList<>();
        int size = 0, porters = 0, loaders = 0;
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split(" ");
            boolean put = p[0].equals("P");
            int m = Integer.parseInt(p[1]);
            int weight = put ? Integer.parseInt(p[2]) : 0;
            // how many threads must finish in this turn
            int expected;
            if (put) {
                int direct = Math.min(loaders, m);
                int fit = Math.min(m - direct, c - size);
                expected = 2 * direct + fit;
                loaders -= direct;
                size += fit;
                porters = m - direct - fit;
            } else {
                int served = Math.min(m, size + porters);
                int freed = Math.min(porters, served);
                expected = served + freed;
                size += freed - served;
                porters -= freed;
                loaders = m - served;
            }
            for (int k = 0; k < m; k++) {
                Job job = new Job(trolley, put, weight);
                live.add(job);
                job.start();
            }
            long end = System.nanoTime() + 1_500_000_000L;
            while (true) {
                boolean calm = true;
                for (Job j : live) if (!j.done() && !j.asleep()) calm = false;
                if (calm && finished(live) >= expected) break;
                if (System.nanoTime() > end) stuck();
                Thread.yield();
            }
            // wake every sleeper once and wait until each has slept again or left
            Map<Job, Long> before = new HashMap<>();
            for (Job j : live) if (!j.done()) before.put(j, j.waits());
            synchronized (trolley) {
                trolley.notifyAll();
            }
            end = System.nanoTime() + 1_500_000_000L;
            for (Map.Entry<Job, Long> e : before.entrySet()) {
                Job j = e.getKey();
                while (!j.done() && !(j.asleep() && j.waits() > e.getValue())) {
                    if (System.nanoTime() > end) stuck();
                    Thread.yield();
                }
            }
            int in_ = 0;
            List<Integer> out = new ArrayList<>();
            boolean failed = false;
            for (Iterator<Job> it = live.iterator(); it.hasNext(); ) {
                Job j = it.next();
                if (!j.done()) continue;
                if (j.failed) failed = true;
                else if (j.porter) in_++;
                else out.add(j.got);
                it.remove();
            }
            Collections.sort(out);
            OUT.append("put ").append(in_).append(" took ").append(out.size()).append(" waiting ").append(live.size());
            if (!out.isEmpty()) {
                OUT.append(" :");
                for (int x : out) OUT.append(' ').append(x);
            }
            OUT.append('\n');
            if (failed) {
                OUT.append("a thread crashed\n");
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

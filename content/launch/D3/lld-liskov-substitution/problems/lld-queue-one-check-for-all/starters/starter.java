import java.io.*;
import java.util.*;

interface JobQueue {
    boolean offer(String job);

    String take();

    int size();
}

class PlainQueue implements JobQueue {
    private final Deque<String> jobs = new ArrayDeque<>();

    public boolean offer(String job) { return jobs.add(job); }

    public String take() { return jobs.isEmpty() ? "" : jobs.poll(); }

    public int size() { return jobs.size(); }
}

class BoundedQueue extends PlainQueue {
    private final int limit;
    BoundedQueue(int limit) { this.limit = limit; }
    @Override
    public boolean offer(String job) {
        if (size() < limit) super.offer(job);
        return true;
    }
}

class NoRepeatQueue extends PlainQueue {
    private final Set<String> seen = new HashSet<>();
    @Override
    public boolean offer(String job) {
        if (seen.add(job)) super.offer(job);
        return true;
    }
}

class QueueCheck {
    String firstBroken(JobQueue queue, List<String> jobs) { return "ok"; } // TODO
}

// ---- The program around your classes. ----
class OddQueue implements JobQueue {
    private final String kind;
    private final int limit;
    private final List<String> jobs = new ArrayList<>();
    private int ghosts = 0;

    OddQueue(String kind, int limit) {
        this.kind = kind;
        this.limit = limit;
    }

    public boolean offer(String job) {
        boolean full = jobs.size() >= limit;
        if (full && (kind.equals("silent") || kind.equals("liar"))) {
            if (kind.equals("liar")) ghosts++;
            return true;
        }
        jobs.add(job);
        return !(full && kind.equals("keeper"));
    }

    public String take() {
        if (jobs.isEmpty()) {
            ghosts = Math.max(0, ghosts - 1);
            return "";
        }
        if (kind.equals("sticky") && jobs.size() == 1) return jobs.get(0);
        return jobs.remove(kind.equals("stack") ? jobs.size() - 1 : 0);
    }

    public int size() { return jobs.size() + ghosts; }
}

public class Main {
    static JobQueue make(String kind, int limit) {
        switch (kind) {
            case "plain": return new PlainQueue();
            case "bounded": return new BoundedQueue(limit);
            case "norepeat": return new NoRepeatQueue();
            default: return new OddQueue(kind, limit);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        JobQueue queue = new PlainQueue();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            List<String> a = Arrays.asList(in.readLine().trim().split(" "));
            switch (a.get(0)) {
                case "new" -> queue = make(a.get(1), Integer.parseInt(a.get(2)));
                case "offer" -> out.append(queue.offer(a.get(1)) ? "in\n" : "refused\n");
                case "take" -> {
                    String job = queue.take();
                    out.append(job.isEmpty() ? "-" : job).append('\n');
                }
                case "size" -> out.append(queue.size()).append('\n');
                default -> {
                    JobQueue fresh = make(a.get(1), Integer.parseInt(a.get(2)));
                    out.append(new QueueCheck().firstBroken(fresh, a.subList(3, a.size()))).append('\n');
                }
            }
        }
        System.out.print(out);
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

import java.io.*;
import java.util.*;

interface Job {
    boolean run(int attempt);
}

interface RetryPlan {
    int waitAfter(int attempt);
}

class FixedRetry implements RetryPlan {
    FixedRetry(int times, int wait) {} // TODO: new
    public int waitAfter(int attempt) { return -1; }
}

class DoublingRetry implements RetryPlan {
    DoublingRetry(int times, int first) {} // new
    public int waitAfter(int attempt) { return -1; }
}

// Today: jobs run in the order they came, and each has one attempt.
class Runner {
    private final Map<String, Job> queue = new LinkedHashMap<>();
    private final Map<String, String> states = new HashMap<>();

    // new: priority and plan are not used yet
    boolean submit(String id, Job job, int priority, RetryPlan plan) {
        if (states.containsKey(id)) return false;
        states.put(id, "ready");
        queue.put(id, job);
        return true;
    }

    String tick() {
        if (queue.isEmpty()) return "";
        String id = queue.keySet().iterator().next();
        Job job = queue.remove(id);
        states.put(id, job.run(1) ? "done" : "failed");
        return id;
    }

    String state(String id) { return states.getOrDefault(id, "unknown"); }

    List<String> ready() { return new ArrayList<>(queue.keySet()); }

    // new
    boolean pause(String id) { return false; }
    boolean resume(String id) { return false; }
    boolean pauseAll() { return false; }
    boolean resumeAll() { return false; }
}

// ---- The program around your classes. ----
class ZigzagRetry implements RetryPlan {
    private final int last;

    ZigzagRetry(int last) { this.last = last; }

    public int waitAfter(int attempt) { return attempt >= last ? -1 : attempt % 2 == 1 ? 1 : 3; }
}

public class Main {
    static final StringBuilder log = new StringBuilder();

    static Job flaky(int fails) {
        return attempt -> {
            log.append(' ').append(attempt);
            return attempt > fails;
        };
    }

    static Job chain(Runner runner, String next, int priority, RetryPlan plan) {
        return attempt -> {
            log.append(' ').append(attempt);
            runner.submit(next, flaky(0), priority, plan);
            return true;
        };
    }

    static RetryPlan plan(String kind, In in) throws IOException {
        if (kind.equals("fixed")) return new FixedRetry(in.nextInt(), in.nextInt());
        if (kind.equals("doubling")) return new DoublingRetry(in.nextInt(), in.nextInt());
        return new ZigzagRetry(in.nextInt());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, RetryPlan> plans = new HashMap<>();
        Runner runner = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), line;
            switch (name) {
                case "runner": runner = new Runner(); continue;
                case "plan": plans.put(in.next(), plan(in.next(), in)); continue;
                case "tick":
                    log.setLength(0);
                    String ran = runner.tick();
                    line = (ran.isEmpty() ? "-" : ran) + log;
                    break;
                case "state": line = runner.state(in.next()); break;
                case "ready":
                    List<String> ids = runner.ready();
                    line = ids.isEmpty() ? "-" : String.join(" ", ids);
                    break;
                case "job": case "chain":
                    String id = in.next();
                    int priority = in.nextInt();
                    RetryPlan plan = plans.get(in.next());
                    Job job = name.equals("job") ? flaky(in.nextInt()) : chain(runner, in.next(), priority, plan);
                    line = runner.submit(id, job, priority, plan) ? "yes" : "no";
                    break;
                case "pause": line = runner.pause(in.next()) ? "yes" : "no"; break;
                case "resume": line = runner.resume(in.next()) ? "yes" : "no"; break;
                case "pauseall": line = runner.pauseAll() ? "yes" : "no"; break;
                default: line = runner.resumeAll() ? "yes" : "no";
            }
            out.append(line).append('\n');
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

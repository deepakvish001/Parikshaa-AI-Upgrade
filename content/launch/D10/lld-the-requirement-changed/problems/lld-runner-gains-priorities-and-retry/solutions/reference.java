import java.io.*;
import java.util.*;

interface Job {
    boolean run(int attempt);
}

interface RetryPlan {
    int waitAfter(int attempt);
}

class FixedRetry implements RetryPlan {
    private final int times, wait;

    FixedRetry(int times, int wait) {
        this.times = times;
        this.wait = wait;
    }

    public int waitAfter(int attempt) { return attempt <= times ? wait : -1; }
}

class DoublingRetry implements RetryPlan {
    private final int times, first;

    DoublingRetry(int times, int first) {
        this.times = times;
        this.first = first;
    }

    public int waitAfter(int attempt) { return attempt <= times ? first << (attempt - 1) : -1; }
}

class Task {
    final String id;
    final int priority;
    private final Job job;
    private final RetryPlan plan;
    private int readyAt, attempts = 0;
    private boolean paused = false;
    private String end = null; // "done" or "failed"

    Task(String id, Job job, int priority, RetryPlan plan, int readyAt) {
        this.id = id;
        this.job = job;
        this.priority = priority;
        this.plan = plan;
        this.readyAt = readyAt;
    }

    boolean canRun(int clock) { return end == null && !paused && readyAt <= clock; }

    void run(int clock) {
        attempts++;
        if (job.run(attempts)) {
            end = "done";
            return;
        }
        int wait = plan.waitAfter(attempts);
        if (wait < 0) end = "failed";
        else readyAt = clock + 1 + wait;
    }

    String state(int clock) {
        if (end != null) return end;
        if (paused) return "paused";
        return canRun(clock) ? "ready" : "waiting";
    }

    boolean setPaused(boolean value) {
        if (end != null || paused == value) return false;
        paused = value;
        return true;
    }
}

class Runner {
    private int clock = 0;
    private boolean stopped = false;
    private final Map<String, Task> tasks = new LinkedHashMap<>();

    boolean submit(String id, Job job, int priority, RetryPlan plan) {
        return tasks.putIfAbsent(id, new Task(id, job, priority, plan, clock + 1)) == null;
    }

    private List<Task> line(int at) {
        List<Task> able = new ArrayList<>();
        for (Task task : tasks.values()) if (task.canRun(at)) able.add(task);
        able.sort((a, b) -> b.priority - a.priority);
        return able;
    }

    String tick() {
        clock++;
        List<Task> line = stopped ? new ArrayList<>() : line(clock);
        if (line.isEmpty()) return "";
        line.get(0).run(clock);
        return line.get(0).id;
    }

    String state(String id) { return tasks.containsKey(id) ? tasks.get(id).state(clock + 1) : "unknown"; }

    List<String> ready() {
        List<String> ids = new ArrayList<>();
        for (Task task : line(clock + 1)) ids.add(task.id);
        return ids;
    }

    boolean pause(String id) { return tasks.containsKey(id) && tasks.get(id).setPaused(true); }

    boolean resume(String id) { return tasks.containsKey(id) && tasks.get(id).setPaused(false); }

    private boolean setStopped(boolean value) {
        boolean changed = stopped != value;
        stopped = value;
        return changed;
    }

    boolean pauseAll() { return setStopped(true); }

    boolean resumeAll() { return setStopped(false); }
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

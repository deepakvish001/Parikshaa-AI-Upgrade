import java.io.*;
import java.util.*;

interface Job {
    boolean run(long now);
}

class Scheduler {
    boolean add(String name, int priority, long start, long every, Job job) { return false; } // TODO

    boolean runAfter(String name, String other) { return false; }

    boolean cancel(String name) { return false; }

    List<String> runDue(long now) { return new ArrayList<>(); }
}

// ---- The program around your class. ----
class NotingJob implements Job {
    private final String name, kind;
    private final Scheduler scheduler;
    private final Map<String, List<Object>> log;
    private int count = 0;

    NotingJob(String name, String kind, Scheduler scheduler, Map<String, List<Object>> log) {
        this.name = name;
        this.kind = kind;
        this.scheduler = scheduler;
        this.log = log;
    }

    public boolean run(long now) {
        log.computeIfAbsent(name, n -> new ArrayList<>()).add(now);
        count++;
        if (kind.equals("adds")) {
            String extra = name + "-x";
            scheduler.add(extra, 5, now, 0, new NotingJob(extra, "ok", scheduler, log));
        }
        return !kind.equals("bad") && (!kind.equals("second") || count > 1);
    }
}

public class Main {
    static String line(List<?> items) {
        if (items.isEmpty()) return "-";
        StringBuilder text = new StringBuilder();
        for (Object item : items) text.append(text.length() > 0 ? " " : "").append(item);
        return text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Scheduler scheduler = new Scheduler();
        Map<String, List<Object>> log = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> {
                    scheduler = new Scheduler();
                    log = new HashMap<>();
                    continue;
                }
                case "add" -> {
                    String name = in.next();
                    int priority = in.nextInt();
                    long start = in.nextLong(), every = in.nextLong();
                    Job job = new NotingJob(name, in.next(), scheduler, log);
                    out.append(scheduler.add(name, priority, start, every, job) ? "yes" : "no");
                }
                case "after" -> out.append(scheduler.runAfter(in.next(), in.next()) ? "yes" : "no");
                case "cancel" -> out.append(scheduler.cancel(in.next()) ? "yes" : "no");
                case "run" -> out.append(line(scheduler.runDue(in.nextLong())));
                default -> out.append(line(log.getOrDefault(in.next(), List.of())));
            }
            out.append('\n');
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

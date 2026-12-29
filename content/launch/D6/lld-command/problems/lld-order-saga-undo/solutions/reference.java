import java.io.*;
import java.util.*;

interface Step {
    String name();
    boolean act();
    boolean undo();
}

class Patient implements Step {
    private final Step step;
    private final int tries;

    Patient(Step step, int tries) {
        this.step = step;
        this.tries = tries;
    }

    public String name() { return step.name(); }

    public boolean act() {
        for (int i = 0; i < tries; i++) if (step.act()) return true;
        return false;
    }

    public boolean undo() {
        for (int i = 0; i < tries; i++) if (step.undo()) return true;
        return false;
    }
}

class Saga {
    private final List<Step> steps = new ArrayList<>();
    private List<Step> stuck = new ArrayList<>();
    private String state = "new";
    private String failedAt = "";

    boolean add(Step step) {
        if (!state.equals("new")) return false;
        steps.add(step);
        return true;
    }

    String run() {
        if (!state.equals("new")) return state;
        List<Step> done = new ArrayList<>();
        for (Step step : steps) {
            if (!step.act()) {
                failedAt = step.name();
                Collections.reverse(done);
                takeBack(done);
                return state;
            }
            done.add(step);
        }
        state = "done";
        return state;
    }

    boolean cancel() {
        if (!state.equals("done")) return false;
        List<Step> done = new ArrayList<>(steps);
        Collections.reverse(done);
        takeBack(done);
        return true;
    }

    int retry() {
        if (state.equals("stuck")) takeBack(stuck);
        return stuck.size();
    }

    private void takeBack(List<Step> done) {
        List<Step> left = new ArrayList<>();
        for (Step step : done) if (!step.undo()) left.add(step);
        stuck = left;
        state = left.isEmpty() ? "undone" : "stuck";
    }

    String state() { return state; }

    String failedAt() { return failedAt; }

    List<String> stuck() {
        List<String> names = new ArrayList<>();
        for (Step step : stuck) names.add(step.name());
        return names;
    }
}

// ---- The program around your classes. ----
class Errand implements Step {
    private final String name;
    private int a, u;
    private final List<String> diary;

    Errand(String name, int a, int u, List<String> diary) {
        this.name = name;
        this.a = a;
        this.u = u;
        this.diary = diary;
    }

    public String name() { return name; }

    public boolean act() {
        diary.add((--a >= 0 ? "!" : "+") + name);
        return a < 0;
    }

    public boolean undo() {
        diary.add((--u >= 0 ? "?" : "-") + name);
        return u < 0;
    }
}

public class Main {
    static String joined(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> diary = new ArrayList<>();
        Map<String, Saga> orders = new HashMap<>();
        for (String o : List.of("o1", "o2", "o3")) orders.put(o, new Saga());
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("diary")) {
                out.append(joined(diary)).append('\n');
                diary.clear();
                continue;
            }
            String o = in.next();
            Saga saga = orders.get(o);
            switch (name) {
                case "new" -> orders.put(o, new Saga());
                case "step", "patient" -> {
                    Step step = new Errand(in.next(), in.nextInt(), in.nextInt(), diary);
                    if (name.equals("patient")) step = new Patient(step, in.nextInt());
                    out.append(saga.add(step) ? "ok\n" : "late\n");
                }
                case "run" -> out.append(saga.run()).append('\n');
                case "cancel" -> out.append(saga.cancel() ? "yes\n" : "no\n");
                case "retry" -> out.append(saga.retry()).append('\n');
                case "state" -> out.append(saga.state()).append('\n');
                case "failed" -> out.append(saga.failedAt().isEmpty() ? "-" : saga.failedAt()).append('\n');
                default -> {
                    List<String> names = saga.stuck();
                    out.append(joined(names)).append('\n');
                    names.clear();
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

import java.io.*;
import java.util.*;

interface Step {
    String name();
    boolean act();
    boolean undo();
}

class Patient implements Step {
    Patient(Step step, int tries) {} // TODO

    public String name() { return ""; }

    public boolean act() { return false; }

    public boolean undo() { return false; }
}

class Saga {
    boolean add(Step step) { return false; }

    String run() { return ""; }

    boolean cancel() { return false; }

    int retry() { return 0; }

    String state() { return ""; }

    String failedAt() { return ""; }

    List<String> stuck() { return new ArrayList<>(); }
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

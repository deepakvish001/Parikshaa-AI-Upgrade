import java.io.*;
import java.util.*;

interface Turtle {
    void forward(int n);

    void left();

    void right();
}

interface Step {
    void run(Turtle turtle);
}

class Forward implements Step {
    private final int n;

    Forward(int n) { this.n = n; }

    public void run(Turtle turtle) { turtle.forward(n); }
}

class Left implements Step {
    public void run(Turtle turtle) { turtle.left(); }
}

class Right implements Step {
    public void run(Turtle turtle) { turtle.right(); }
}

class Sequence implements Step {
    private final List<Step> steps;

    Sequence(List<Step> steps) { this.steps = steps; }

    public void run(Turtle turtle) {
        for (Step step : steps) step.run(turtle);
    }
}

class Repeat implements Step {
    private final int times;
    private final Step body;

    Repeat(int times, Step body) {
        this.times = times;
        this.body = body;
    }

    public void run(Turtle turtle) {
        for (int i = 0; i < times; i++) body.run(turtle);
    }
}

class TurtleReader {
    Step read(String text) { return steps(Arrays.asList(text.split(" ")).iterator()); }

    /** Reads up to the closing bracket, or to the end. */
    private Step steps(Iterator<String> words) {
        List<Step> steps = new ArrayList<>();
        while (words.hasNext()) {
            String word = words.next();
            if (word.equals("}")) break;
            switch (word) {
                case "forward" -> steps.add(new Forward(Integer.parseInt(words.next())));
                case "left" -> steps.add(new Left());
                case "right" -> steps.add(new Right());
                default -> {
                    int times = Integer.parseInt(words.next());
                    words.next(); // the opening bracket
                    steps.add(new Repeat(times, steps(words)));
                }
            }
        }
        return new Sequence(steps);
    }
}

// ---- The program around your classes. ----
class Walker implements Turtle {
    int x = 0, y = 0, way = 0;

    public void forward(int n) {
        x += new int[] {0, 1, 0, -1}[way] * n;
        y += new int[] {1, 0, -1, 0}[way] * n;
    }

    public void left() { way = (way + 3) % 4; }

    public void right() { way = (way + 1) % 4; }
}

class Scribe implements Turtle {
    final List<String> calls = new ArrayList<>();

    public void forward(int n) { calls.add("f" + n); }

    public void left() { calls.add("l"); }

    public void right() { calls.add("r"); }
}

class Hop implements Step {
    private final int n;

    Hop(int n) { this.n = n; }

    public void run(Turtle turtle) {
        turtle.forward(n);
        turtle.right();
        turtle.forward(n);
        turtle.left();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        TurtleReader reader = new TurtleReader();
        Map<String, Step> steps = new HashMap<>();
        Walker walker = new Walker();
        for (int q = Integer.parseInt(input.readLine().trim()); q > 0; q--) {
            String row = input.readLine().trim();
            String[] a = row.split(" ");
            switch (a[0]) {
                case "read" -> steps.put(a[1], reader.read(row.split(" ", 3)[2]));
                case "hop" -> steps.put(a[1], new Hop(Integer.parseInt(a[2])));
                case "wrap" -> steps.put(a[1], new Repeat(Integer.parseInt(a[2]), steps.get(a[3])));
                case "go" -> {
                    steps.get(a[1]).run(walker);
                    out.append(walker.x + " " + walker.y + " " + "NESW".charAt(walker.way) + "\n");
                }
                case "home" -> walker = new Walker();
                default -> {
                    Scribe scribe = new Scribe();
                    steps.get(a[1]).run(scribe);
                    out.append(scribe.calls.isEmpty() ? "-" : String.join(" ", scribe.calls)).append('\n');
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

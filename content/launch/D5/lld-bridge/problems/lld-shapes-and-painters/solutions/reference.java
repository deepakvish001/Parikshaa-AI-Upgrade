import java.io.*;
import java.util.*;

interface Painter {
    String row(int gap, int length);
}

interface Shape {
    List<String> draw();

    boolean grow(int factor);

    int cells();
}

class TextPainter implements Painter {
    private final String mark;

    TextPainter(String mark) { this.mark = mark; }

    public String row(int gap, int length) { return ".".repeat(gap) + mark.repeat(length); }
}

class CodePainter implements Painter {
    public String row(int gap, int length) { return (gap > 0 ? gap + "." : "") + length + "x"; }
}

class Box implements Shape {
    private static final int LIMIT = 20;
    private final Painter painter;
    private int width, height;

    Box(Painter painter, int width, int height) {
        this.painter = painter;
        this.width = width;
        this.height = height;
    }

    public List<String> draw() {
        List<String> rows = new ArrayList<>();
        for (int i = 0; i < height; i++) rows.add(painter.row(0, width));
        return rows;
    }

    public boolean grow(int factor) {
        if (Math.max(width, height) * factor > LIMIT) return false;
        width *= factor;
        height *= factor;
        return true;
    }

    public int cells() { return width * height; }
}

class Stairs implements Shape {
    private static final int LIMIT = 20;
    private final Painter painter;
    private int steps;

    Stairs(Painter painter, int steps) {
        this.painter = painter;
        this.steps = steps;
    }

    public List<String> draw() {
        List<String> rows = new ArrayList<>();
        for (int i = 1; i <= steps; i++) rows.add(painter.row(steps - i, i));
        return rows;
    }

    public boolean grow(int factor) {
        if (steps * factor > LIMIT) return false;
        steps *= factor;
        return true;
    }

    public int cells() { return steps * (steps + 1) / 2; }
}

// ---- The program around your classes. ----
class StitchPainter implements Painter {
    private int made = 0;

    public String row(int gap, int length) { return ++made + ":" + gap + "+" + length; }
}

class Comb implements Shape {
    private final Painter painter;
    private final int teeth;

    Comb(Painter painter, int teeth) {
        this.painter = painter;
        this.teeth = teeth;
    }

    public List<String> draw() {
        List<String> rows = new ArrayList<>();
        for (int i = 0; i < teeth; i++) rows.add(painter.row(0, i % 2 == 1 ? 1 : teeth));
        return rows;
    }

    public boolean grow(int factor) { return false; }

    public int cells() { return (teeth + 1) / 2 * teeth + teeth / 2; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Painter> painters = new HashMap<>();
        Map<String, Shape> shapes = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            switch (name) {
                case "text" -> painters.put(key, new TextPainter(in.next()));
                case "code" -> painters.put(key, new CodePainter());
                case "stitch" -> painters.put(key, new StitchPainter());
                case "box" -> shapes.put(key, new Box(painters.get(in.next()), in.nextInt(), in.nextInt()));
                case "stairs" -> shapes.put(key, new Stairs(painters.get(in.next()), in.nextInt()));
                case "comb" -> shapes.put(key, new Comb(painters.get(in.next()), in.nextInt()));
                case "draw" -> {
                    for (String row : shapes.get(key).draw()) out.append(row).append('\n');
                }
                case "grow" -> out.append(shapes.get(key).grow(in.nextInt()) ? "yes\n" : "no\n");
                default -> out.append(shapes.get(key).cells()).append('\n');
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

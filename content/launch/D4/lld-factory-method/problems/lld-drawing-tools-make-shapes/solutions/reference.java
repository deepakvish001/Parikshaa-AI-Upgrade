import java.io.*;
import java.util.*;

interface Shape {
    String label();

    long area();
}

class Rectangle implements Shape {
    private final int width, height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    public String label() { return "rectangle"; }

    public long area() { return (long) width * height; }
}

class Square implements Shape {
    private final int side;

    Square(int side) { this.side = side; }

    public String label() { return "square"; }

    public long area() { return (long) side * side; }
}

abstract class Tool {
    abstract Shape makeShape(int left, int top, int width, int height);

    Shape drag(int x1, int y1, int x2, int y2) {
        int width = Math.abs(x1 - x2), height = Math.abs(y1 - y2);
        if (width == 0 || height == 0) return null;
        return makeShape(Math.min(x1, x2), Math.min(y1, y2), width, height);
    }
}

class RectangleTool extends Tool {
    Shape makeShape(int left, int top, int width, int height) { return new Rectangle(width, height); }
}

class SquareTool extends Tool {
    Shape makeShape(int left, int top, int width, int height) { return new Square(Math.min(width, height)); }
}

class Canvas {
    private Tool tool = null;
    private final List<Shape> shapes = new ArrayList<>();

    void use(Tool tool) { this.tool = tool; }

    boolean drag(int x1, int y1, int x2, int y2) {
        if (tool == null) return false;
        Shape shape = tool.drag(x1, y1, x2, y2);
        if (shape == null) return false;
        shapes.add(shape);
        return true;
    }

    List<String> labels() {
        List<String> all = new ArrayList<>();
        for (Shape s : shapes) all.add(s.label());
        return all;
    }

    long totalArea() {
        long sum = 0;
        for (Shape s : shapes) sum += s.area();
        return sum;
    }
}

// ---- The program around your classes. ----
class Stamp implements Shape {
    private final String text;

    Stamp(String text) { this.text = text; }

    public String label() { return text; }

    public long area() { return 1; }
}

class StampTool extends Tool {
    Shape makeShape(int left, int top, int width, int height) {
        return new Stamp("stamp-" + left + "-" + top + "-" + width + "x" + height);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Tool> tools = new HashMap<>();
        tools.put("rectangle", new RectangleTool());
        tools.put("square", new SquareTool());
        tools.put("stamp", new StampTool());
        Map<String, Canvas> canvases = new HashMap<>();
        Canvas canvas = new Canvas();
        canvases.put("main", canvas);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> canvas = canvases.computeIfAbsent(in.next(), k -> new Canvas());
                case "use" -> canvas.use(tools.get(in.next()));
                case "drag" -> {
                    boolean added = canvas.drag(in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt());
                    out.append(added ? "yes\n" : "no\n");
                }
                case "labels" -> {
                    String all = String.join(" ", canvas.labels());
                    out.append(all.isEmpty() ? "-" : all).append('\n');
                }
                default -> out.append(canvas.totalArea()).append('\n');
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

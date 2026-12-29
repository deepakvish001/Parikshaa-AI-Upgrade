import java.io.*;
import java.util.*;

interface Shape {
    boolean contains(int x, int y);
}

class Circle implements Shape {
    private final int cx, cy, r;

    Circle(int cx, int cy, int r) {
        this.cx = cx;
        this.cy = cy;
        this.r = r;
    }

    public boolean contains(int x, int y) {
        int dx = x - cx, dy = y - cy;
        return dx * dx + dy * dy <= r * r;
    }
}

class Rect implements Shape {
    private final int x1, y1, x2, y2;

    Rect(int x1, int y1, int x2, int y2) {
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;
    }

    public boolean contains(int x, int y) { return x1 <= x && x <= x2 && y1 <= y && y <= y2; }
}

class Cut implements Shape {
    private final Shape outer, inner;

    Cut(Shape outer, Shape inner) {
        this.outer = outer;
        this.inner = inner;
    }

    public boolean contains(int x, int y) { return outer.contains(x, y) && !inner.contains(x, y); }
}

class Rangoli {
    private final List<String> colours = new ArrayList<>();
    private final List<Shape> shapes = new ArrayList<>();

    void add(String colour, Shape shape) {
        colours.add(colour);
        shapes.add(shape);
    }

    String colourAt(int x, int y) {
        for (int i = shapes.size() - 1; i >= 0; i--)
            if (shapes.get(i).contains(x, y)) return colours.get(i);
        return "floor";
    }

    int layersAt(int x, int y) {
        int layers = 0;
        for (Shape shape : shapes) if (shape.contains(x, y)) layers++;
        return layers;
    }
}

// ---- The program around your classes. ----
class Diamond implements Shape {
    private final int cx, cy, r;

    Diamond(int cx, int cy, int r) {
        this.cx = cx;
        this.cy = cy;
        this.r = r;
    }

    public boolean contains(int x, int y) { return Math.abs(x - cx) + Math.abs(y - cy) <= r; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Rangoli rangoli = new Rangoli();
        List<Shape> shapes = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("colour")) {
                out.append(rangoli.colourAt(in.nextInt(), in.nextInt())).append('\n');
            } else if (name.equals("layers")) {
                out.append(rangoli.layersAt(in.nextInt(), in.nextInt())).append('\n');
            } else {
                String colour = in.next();
                int a = in.nextInt(), b = in.nextInt();
                Shape shape = switch (name) {
                    case "circle" -> new Circle(a, b, in.nextInt());
                    case "diamond" -> new Diamond(a, b, in.nextInt());
                    case "rect" -> new Rect(a, b, in.nextInt(), in.nextInt());
                    default -> new Cut(shapes.get(a - 1), shapes.get(b - 1));
                };
                shapes.add(shape);
                rangoli.add(colour, shape);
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

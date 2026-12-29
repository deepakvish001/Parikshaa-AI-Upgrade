import java.io.*;
import java.util.*;

interface Shape {
    boolean contains(int x, int y);
}

class Circle implements Shape {
    Circle(int cx, int cy, int r) {} // TODO
    public boolean contains(int x, int y) { return false; }
}

class Rect implements Shape {
    Rect(int x1, int y1, int x2, int y2) {}
    public boolean contains(int x, int y) { return false; }
}

class Cut implements Shape {
    Cut(Shape outer, Shape inner) {}
    public boolean contains(int x, int y) { return false; }
}

class Rangoli {
    void add(String colour, Shape shape) {}
    String colourAt(int x, int y) { return ""; }
    int layersAt(int x, int y) { return 0; }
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

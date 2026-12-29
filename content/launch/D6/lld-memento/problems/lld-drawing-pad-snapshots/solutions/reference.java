import java.io.*;
import java.util.*;

interface Snapshot {
    String title();
}

class Pad {
    private static final class Shape {
        private final String name;
        private String color;

        Shape(String name, String color) {
            this.name = name;
            this.color = color;
        }
    }

    private static final class Sealed implements Snapshot {
        private final Pad owner;
        private final String title;
        private final List<Shape> shapes;

        Sealed(Pad owner, String title, List<Shape> shapes) {
            this.owner = owner;
            this.title = title;
            this.shapes = shapes;
        }

        public String title() { return title; }
    }

    private List<Shape> shapes = new ArrayList<>();

    private static List<Shape> copy(List<Shape> from) {
        List<Shape> result = new ArrayList<>();
        for (Shape s : from) result.add(new Shape(s.name, s.color));
        return result;
    }

    void draw(String shape, String color) { shapes.add(new Shape(shape, color)); }

    boolean recolor(int place, String color) {
        if (place > shapes.size()) return false;
        shapes.get(place - 1).color = color;
        return true;
    }

    List<String> picture() {
        List<String> result = new ArrayList<>();
        for (Shape s : shapes) result.add(s.name + ":" + s.color);
        return result;
    }

    Snapshot save(String title) { return new Sealed(this, title, copy(shapes)); }

    boolean restore(Snapshot snapshot) {
        if (!(snapshot instanceof Sealed)) return false;
        Sealed sealed = (Sealed) snapshot;
        if (sealed.owner != this) return false;
        shapes = copy(sealed.shapes);
        return true;
    }
}

// ---- The program around your classes. ----
class Blank implements Snapshot {
    public String title() { return "blank"; }
}

public class Main {
    static String give(Pad pad, Snapshot s) {
        return s == null ? "none" : s.title() + (pad.restore(s) ? " yes" : " no");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Pad[] pads = {new Pad(), new Pad()};
        Pad pad = pads[0];
        Map<String, Snapshot> kept = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "pad" -> pad = pads[in.nextInt() - 1];
                case "draw" -> pad.draw(in.next(), in.next());
                case "recolor" -> out.append(pad.recolor(in.nextInt(), in.next()) ? "yes\n" : "no\n");
                case "show" -> {
                    List<String> list = pad.picture();
                    out.append(list.isEmpty() ? "-" : String.join(" ", list)).append('\n');
                }
                case "save" -> {
                    String title = in.next();
                    kept.put(title, pad.save(title));
                }
                case "restore" -> out.append(give(pad, kept.get(in.next()))).append('\n');
                default -> out.append(give(pad, new Blank())).append('\n');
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

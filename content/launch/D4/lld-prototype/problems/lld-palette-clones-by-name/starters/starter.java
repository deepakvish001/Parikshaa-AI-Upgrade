import java.io.*;
import java.util.*;

interface Widget {
    Widget clone();
    void resize(int width);
    String show();
}

class Button implements Widget {
    Button(String label, int width) {} // TODO

    public Widget clone() { return null; }

    public void resize(int width) {}

    public String show() { return ""; }
}

class Slider implements Widget {
    Slider(int low, int high, int width) {} // TODO

    public Widget clone() { return null; }

    public void resize(int width) {}

    public String show() { return ""; }
}

class Palette {
    void save(String name, Widget widget) {} // TODO

    Widget create(String name) { return null; }

    boolean remove(String name) { return false; }

    List<String> names() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Stamp implements Widget {
    private final String text;
    private int width, times;

    Stamp(String text, int width, int times) {
        this.text = text;
        this.width = width;
        this.times = times;
    }

    public Widget clone() { return new Stamp(text, width, times); }

    public void resize(int width) {
        this.width = width;
        times++;
    }

    public String show() { return "stamp:" + text + ":" + width + ":" + times; }
}

public class Main {
    static final List<Widget> screen = new ArrayList<>();

    static Widget at(int i) { return i <= screen.size() ? screen.get(i - 1) : null; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Palette[] palettes = {null, new Palette(), new Palette()};
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "button" -> screen.add(new Button(in.next(), in.nextInt()));
                case "slider" -> screen.add(new Slider(in.nextInt(), in.nextInt(), in.nextInt()));
                case "stamp" -> screen.add(new Stamp(in.next(), in.nextInt(), 0));
                case "create" -> {
                    Widget widget = palettes[in.nextInt()].create(in.next());
                    if (widget != null) screen.add(widget);
                    out.append(widget == null ? "none" : widget.show()).append('\n');
                }
                case "remove" -> out.append(palettes[in.nextInt()].remove(in.next()) ? "yes\n" : "no\n");
                case "names" -> {
                    String names = String.join(" ", palettes[in.nextInt()].names());
                    out.append(names.isEmpty() ? "-" : names).append('\n');
                }
                case "save" -> {
                    Palette palette = palettes[in.nextInt()];
                    String name = in.next();
                    Widget widget = at(in.nextInt());
                    if (widget == null) out.append("none\n");
                    else palette.save(name, widget);
                }
                case "resize" -> {
                    Widget widget = at(in.nextInt());
                    int width = in.nextInt();
                    if (widget == null) out.append("none\n");
                    else widget.resize(width);
                }
                default -> {
                    Widget widget = at(in.nextInt());
                    out.append(widget == null ? "none" : widget.show()).append('\n');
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

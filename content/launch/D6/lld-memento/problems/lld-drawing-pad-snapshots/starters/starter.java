import java.io.*;
import java.util.*;

interface Snapshot {
    String title();
}

class Pad {
    void draw(String shape, String color) {} // TODO

    boolean recolor(int place, String color) { return false; }

    List<String> picture() { return new ArrayList<>(); }

    Snapshot save(String title) { return null; }

    boolean restore(Snapshot snapshot) { return false; }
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

import java.io.*;
import java.util.*;

interface Style {
    String name();
}

interface StyleMaker {
    Style make(String font, int size);

    void drop(Style style);
}

class StylePool {
    StylePool(StyleMaker maker) {} // TODO

    int size() { return 0; }
}

class StyledText {
    StyledText(StylePool pool) {}

    void append(String text, String font, int size) {}

    boolean format(int first, int last, String font, int size) { return false; }

    boolean erase(int first, int last) { return false; }

    List<String> runs() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class LiveStyle implements Style {
    String text;

    LiveStyle(String text) { this.text = text; }

    public String name() { return text; }
}

class CountingMaker implements StyleMaker {
    int made = 0, dropped = 0;

    public Style make(String font, int size) {
        made++;
        return new LiveStyle(font + "/" + size);
    }

    public void drop(Style style) {
        dropped++;
        ((LiveStyle) style).text = "gone";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CountingMaker maker = new CountingMaker();
        StylePool pool = new StylePool(maker);
        StyledText text = new StyledText(pool);
        Map<String, StyledText> texts = new HashMap<>();
        texts.put("main", text);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "text" -> text = texts.computeIfAbsent(in.next(), n -> new StyledText(pool));
                case "append" -> text.append(in.next(), in.next(), in.nextInt());
                case "format" -> out.append(text.format(in.nextInt(), in.nextInt(), in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "erase" -> out.append(text.erase(in.nextInt(), in.nextInt()) ? "yes\n" : "no\n");
                case "runs" -> out.append(text.runs().isEmpty() ? "-" : String.join(" ", text.runs())).append('\n');
                default -> out.append(maker.made + " " + maker.dropped + " " + pool.size() + "\n");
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

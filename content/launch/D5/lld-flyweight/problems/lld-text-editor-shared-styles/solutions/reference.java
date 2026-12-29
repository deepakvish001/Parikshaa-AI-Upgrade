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
    private final StyleMaker maker;
    private final Map<String, Style> styles = new HashMap<>();
    private final Map<String, Integer> uses = new HashMap<>();

    StylePool(StyleMaker maker) { this.maker = maker; }

    Style get(String font, int size) { return styles.computeIfAbsent(font + "/" + size, name -> maker.make(font, size)); }

    void hold(Style style) { uses.merge(style.name(), 1, Integer::sum); }

    void release(Style style) {
        String name = style.name();
        if (uses.merge(name, -1, Integer::sum) > 0) return;
        uses.remove(name);
        styles.remove(name);
        maker.drop(style);
    }

    int size() { return styles.size(); }
}

class Run {
    final String letters;
    final Style style;

    Run(String letters, Style style) {
        this.letters = letters;
        this.style = style;
    }
}

class StyledText {
    private final StylePool pool;
    private List<Run> runs = new ArrayList<>();

    StyledText(StylePool pool) { this.pool = pool; }

    void append(String text, String font, int size) {
        List<Run> pieces = new ArrayList<>(runs);
        pieces.add(new Run(text, pool.get(font, size)));
        set(pieces);
    }

    boolean format(int first, int last, String font, int size) {
        if (!inside(first, last)) return false;
        StringBuilder middle = new StringBuilder();
        for (Run run : part(first, last)) middle.append(run.letters);
        List<Run> pieces = part(1, first - 1);
        pieces.add(new Run(middle.toString(), pool.get(font, size)));
        pieces.addAll(part(last + 1, length()));
        set(pieces);
        return true;
    }

    boolean erase(int first, int last) {
        if (!inside(first, last)) return false;
        List<Run> pieces = part(1, first - 1);
        pieces.addAll(part(last + 1, length()));
        set(pieces);
        return true;
    }

    List<String> runs() {
        List<String> texts = new ArrayList<>();
        for (Run run : runs) texts.add(run.letters + ":" + run.style.name());
        return texts;
    }

    private int length() {
        int sum = 0;
        for (Run run : runs) sum += run.letters.length();
        return sum;
    }

    private boolean inside(int first, int last) { return 1 <= first && first <= last && last <= length(); }

    private List<Run> part(int first, int last) {
        List<Run> pieces = new ArrayList<>();
        int before = 0;
        for (Run run : runs) {
            int from = Math.max(0, first - 1 - before), to = Math.min(run.letters.length(), last - before);
            if (from < to) pieces.add(new Run(run.letters.substring(from, to), run.style));
            before += run.letters.length();
        }
        return pieces;
    }

    private void set(List<Run> pieces) {
        List<Run> joined = new ArrayList<>();
        for (Run run : pieces) {
            Run end = joined.isEmpty() ? null : joined.get(joined.size() - 1);
            if (end != null && end.style == run.style) joined.set(joined.size() - 1, new Run(end.letters + run.letters, run.style));
            else joined.add(run);
        }
        for (Run run : joined) pool.hold(run.style);
        for (Run run : runs) pool.release(run.style);
        runs = joined;
    }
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

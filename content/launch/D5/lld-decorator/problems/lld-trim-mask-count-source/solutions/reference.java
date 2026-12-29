import java.io.*;
import java.util.*;

interface Source {
    String read(String key);
}

class Trimmed implements Source {
    private final Source inner;
    private final int limit;

    Trimmed(Source inner, int limit) {
        this.inner = inner;
        this.limit = limit;
    }

    public String read(String key) {
        String text = inner.read(key);
        return text.substring(0, Math.min(limit, text.length()));
    }
}

class Masked implements Source {
    private final Source inner;
    private final int keep;

    Masked(Source inner, int keep) {
        this.inner = inner;
        this.keep = keep;
    }

    public String read(String key) {
        String text = inner.read(key);
        int hidden = Math.max(0, text.length() - keep);
        return "*".repeat(hidden) + text.substring(hidden);
    }
}

class Counted implements Source {
    private final Source inner;
    private int reads = 0;
    private int letters = 0;

    Counted(Source inner) { this.inner = inner; }

    public String read(String key) {
        String text = inner.read(key);
        reads++;
        letters += text.length();
        return text;
    }

    int reads() { return reads; }

    int letters() { return letters; }
}

// ---- The program around your classes. ----
class Shelf implements Source {
    final Map<String, String> texts = new HashMap<>();
    int fetches = 0;

    public String read(String key) {
        fetches++;
        return texts.getOrDefault(key, "");
    }
}

class Flipped implements Source {
    private final Source inner;

    Flipped(Source inner) { this.inner = inner; }

    public String read(String key) { return new StringBuilder(inner.read(key)).reverse().toString(); }
}

public class Main {
    static String dash(String text) { return text.isEmpty() ? "-" : text; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Shelf shelf = new Shelf();
        Source stack = shelf;
        List<Counted> counters = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "put" -> shelf.texts.put(in.next(), in.next());
                case "new" -> {
                    stack = shelf;
                    counters.clear();
                }
                case "trim" -> stack = new Trimmed(stack, in.nextInt());
                case "mask" -> stack = new Masked(stack, in.nextInt());
                case "flip" -> stack = new Flipped(stack);
                case "count" -> {
                    Counted counted = new Counted(stack);
                    counters.add(counted);
                    stack = counted;
                }
                case "read" -> out.append(dash(stack.read(in.next()))).append('\n');
                case "counts" -> {
                    StringJoiner words = new StringJoiner(" ");
                    for (Counted c : counters) words.add(c.reads() + ":" + c.letters());
                    out.append(dash(words.toString())).append('\n');
                }
                default -> out.append(shelf.fetches).append('\n');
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

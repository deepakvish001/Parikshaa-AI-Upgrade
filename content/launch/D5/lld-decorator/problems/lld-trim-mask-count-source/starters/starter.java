import java.io.*;
import java.util.*;

interface Source {
    String read(String key);
}

class Trimmed implements Source {
    Trimmed(Source inner, int limit) {} // TODO

    public String read(String key) { return ""; }
}

class Masked implements Source {
    Masked(Source inner, int keep) {}

    public String read(String key) { return ""; }
}

class Counted implements Source {
    Counted(Source inner) {}

    public String read(String key) { return ""; }

    int reads() { return 0; }

    int letters() { return 0; }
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

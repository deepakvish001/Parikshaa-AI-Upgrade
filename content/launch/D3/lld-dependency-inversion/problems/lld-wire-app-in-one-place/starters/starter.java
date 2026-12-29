import java.io.*;
import java.util.*;

interface Part {
    String label();

    void close();
}

interface Maker {
    Part make(List<Part> parts);
}

class Wiring {
    private final List<String> names = new ArrayList<>();
    private final Map<String, List<String>> needs = new HashMap<>();
    private final Map<String, Maker> makers = new HashMap<>();
    private final Map<String, Part> made = new LinkedHashMap<>();

    boolean add(String name, List<String> itsNeeds, Maker maker) {
        names.add(name);
        needs.put(name, itsNeeds);
        makers.put(name, maker);
        return true;
    }

    Part get(String name) {
        // TODO: this trusts the order in which the parts were added
        for (String known : names) {
            if (!made.containsKey(known)) {
                List<Part> parts = new ArrayList<>();
                for (String need : needs.get(known)) if (made.containsKey(need)) parts.add(made.get(need));
                made.put(known, makers.get(known).make(parts));
            }
            if (known.equals(name)) return made.get(known);
        }
        throw new IllegalArgumentException("missing " + name);
    }

    void closeAll() {
        for (Part part : made.values()) part.close();
        made.clear();
    }
}

// ---- The program around your class. ----
class NotingPart implements Part {
    private final String text;
    private final StringBuilder out;

    NotingPart(String text, StringBuilder out) {
        this.text = text;
        this.out = out;
    }

    public String label() { return text; }

    public void close() { out.append("closed ").append(text).append('\n'); }
}

class NotingMaker implements Maker {
    private static int total = 0;
    private final String name;
    private final StringBuilder out;

    NotingMaker(String name, StringBuilder out) {
        this.name = name;
        this.out = out;
    }

    public Part make(List<Part> parts) {
        Part part = new NotingPart(name + "#" + ++total, out);
        StringJoiner with = new StringJoiner(" ");
        with.setEmptyValue("-");
        for (Part p : parts) with.add(p.label());
        out.append("made ").append(part.label()).append(" with ").append(with).append('\n');
        return part;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Wiring> wirings = new HashMap<>();
        Map<String, List<String>> lists = new HashMap<>();
        Wiring wiring = new Wiring();
        wirings.put("main", wiring);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "in" -> wiring = wirings.computeIfAbsent(in.next(), w -> new Wiring());
                case "add" -> {
                    String name = in.next();
                    List<String> needs = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) needs.add(in.next());
                    lists.put(name, needs);
                    out.append(wiring.add(name, needs, new NotingMaker(name, out)) ? "yes\n" : "no\n");
                }
                case "scribble" -> lists.get(in.next()).add(in.next());
                case "close" -> wiring.closeAll();
                default -> {
                    try {
                        String label = wiring.get(in.next()).label();
                        out.append("got ").append(label).append('\n');
                    } catch (IllegalArgumentException trouble) {
                        out.append("refused ").append(trouble.getMessage()).append('\n');
                    }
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

import java.io.*;
import java.util.*;

interface Part {
    String describe();

    void close();
}

interface Maker {
    Part make(Request request);
}

class Rule {
    final String lifetime;
    final Maker maker;

    Rule(String lifetime, Maker maker) {
        this.lifetime = lifetime;
        this.maker = maker;
    }
}

class Request {
    private final Map<String, Rule> rules;
    private final Map<String, Part> singles;
    private final Map<String, Part> own = new HashMap<>();
    private final Deque<Part> toClose = new ArrayDeque<>();
    private boolean open = true;

    Request(Map<String, Rule> rules, Map<String, Part> singles) {
        this.rules = rules;
        this.singles = singles;
    }

    Part get(String name) {
        if (!open) return null;
        Rule rule = rules.get(name);
        if (rule.lifetime.equals("fresh")) return rule.maker.make(this);
        boolean single = rule.lifetime.equals("single");
        Map<String, Part> kept = single ? singles : own;
        if (!kept.containsKey(name)) {
            Part part = rule.maker.make(this);
            kept.put(name, part);
            if (!single) toClose.push(part);
        }
        return kept.get(name);
    }

    void close() {
        open = false;
        while (!toClose.isEmpty()) toClose.pop().close();
    }
}

class Container {
    private final Map<String, Rule> rules = new HashMap<>();
    private final Map<String, Part> singles = new HashMap<>();

    void put(String name, String lifetime, Maker maker) { rules.put(name, new Rule(lifetime, maker)); }

    Request openRequest() { return new Request(rules, singles); }
}

// ---- The program around your classes. ----
class Thing implements Part {
    static final StringBuilder out = new StringBuilder();
    private static int made = 0;
    private final String name, text;

    Thing(String name, List<Part> needs) {
        this.name = name + "#" + ++made;
        List<String> inside = new ArrayList<>();
        for (Part part : needs) inside.add(show(part));
        text = this.name + (needs.isEmpty() ? "" : "(" + String.join(",", inside) + ")");
    }

    public String describe() { return text; }

    public void close() { out.append("close ").append(name).append('\n'); }

    static String show(Part part) { return part == null ? "nothing" : part.describe(); }
}

public class Main {
    static Maker makerOf(String name, List<String> needs) {
        return request -> {
            List<Part> parts = new ArrayList<>();
            for (String need : needs) parts.add(request.get(need));
            return new Thing(name, parts);
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Container box = new Container();
        Map<String, Request> requests = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> {
                    box = new Container();
                    requests.clear();
                }
                case "put" -> {
                    String name = in.next(), lifetime = in.next();
                    List<String> needs = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) needs.add(in.next());
                    box.put(name, lifetime, makerOf(name, needs));
                }
                case "open" -> requests.put(in.next(), box.openRequest());
                case "get" -> {
                    String text = Thing.show(requests.get(in.next()).get(in.next()));
                    Thing.out.append(text).append('\n');
                }
                default -> {
                    requests.get(in.next()).close();
                    Thing.out.append("done\n");
                }
            }
        }
        System.out.print(Thing.out);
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

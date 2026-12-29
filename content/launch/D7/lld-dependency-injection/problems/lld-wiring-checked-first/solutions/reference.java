import java.io.*;
import java.util.*;

interface Part {
    String describe();
}

interface Maker {
    Part make(List<Part> needs);
}

class Rule {
    final String lifetime;
    final List<String> needs;
    final Maker maker;

    Rule(String lifetime, List<String> needs, Maker maker) {
        this.lifetime = lifetime;
        this.needs = new ArrayList<>(needs);
        this.maker = maker;
    }
}

class Container {
    private final Map<String, Rule> rules = new TreeMap<>();
    private final Map<String, Part> singles = new HashMap<>();
    private boolean started = false;

    boolean put(String name, String lifetime, List<String> needs, Maker maker) {
        if (started || rules.containsKey(name)) return false;
        rules.put(name, new Rule(lifetime, needs, maker));
        return true;
    }

    List<String> check() {
        List<String> found = new ArrayList<>();
        Map<String, Set<String>> reach = new HashMap<>();
        for (String name : rules.keySet()) {
            reach.put(name, reach(name, false));
            for (String need : rules.get(name).needs)
                if (!rules.containsKey(need)) found.add("missing:" + name + ":" + need);
        }
        for (String name : rules.keySet()) {
            List<String> circle = new ArrayList<>();
            for (String other : reach.get(name)) if (reach.get(other).contains(name)) circle.add(other);
            if (!circle.isEmpty() && circle.get(0).equals(name)) found.add("circle:" + String.join("+", circle));
        }
        for (String name : rules.keySet()) {
            if (!rules.get(name).lifetime.equals("single")) continue;
            for (String held : reach(name, true))
                if (rules.get(held).lifetime.equals("request")) found.add("captive:" + name + ":" + held);
        }
        return found;
    }

    private Set<String> reach(String start, boolean onlyFresh) {
        Set<String> seen = new TreeSet<>();
        Deque<String> todo = new ArrayDeque<>(rules.get(start).needs);
        while (!todo.isEmpty()) {
            String name = todo.pop();
            Rule rule = rules.get(name);
            if (rule == null || !seen.add(name)) continue;
            if (!onlyFresh || rule.lifetime.equals("fresh")) todo.addAll(rule.needs);
        }
        return seen;
    }

    boolean start() {
        if (started) return true;
        if (!check().isEmpty()) return false;
        started = true;
        for (String name : rules.keySet())
            if (rules.get(name).lifetime.equals("single")) part(name, new HashMap<>());
        return true;
    }

    Part serve(String name) {
        return started && rules.containsKey(name) ? part(name, new HashMap<>()) : null;
    }

    private Part part(String name, Map<String, Part> request) {
        Rule rule = rules.get(name);
        Map<String, Part> kept = rule.lifetime.equals("single") ? singles : request;
        boolean keep = !rule.lifetime.equals("fresh");
        if (keep && kept.containsKey(name)) return kept.get(name);
        List<Part> needs = new ArrayList<>();
        for (String need : rule.needs) needs.add(part(need, request));
        Part made = rule.maker.make(needs);
        if (keep) kept.put(name, made);
        return made;
    }
}

// ---- The program around your classes. ----
class Thing implements Part {
    private static int made = 0;
    private final String text;

    Thing(String name, List<Part> needs) {
        List<String> inside = new ArrayList<>();
        for (Part part : needs) inside.add(part.describe());
        text = name + "#" + ++made + (needs.isEmpty() ? "" : "(" + String.join(",", inside) + ")");
    }

    public String describe() { return text; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Container box = new Container();
        List<String> needs = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> box = new Container();
                case "put" -> {
                    String name = in.next(), lifetime = in.next();
                    for (int k = in.nextInt(); k > 0; k--) needs.add(in.next());
                    out.append(box.put(name, lifetime, needs, parts -> new Thing(name, parts)) ? "yes\n" : "no\n");
                    needs.clear();
                }
                case "check" -> {
                    List<String> found = box.check();
                    out.append(found.isEmpty() ? "-" : String.join(" ", found)).append('\n');
                }
                case "start" -> out.append(box.start() ? "yes\n" : "no\n");
                default -> {
                    Part part = box.serve(in.next());
                    out.append(part == null ? "nothing" : part.describe()).append('\n');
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

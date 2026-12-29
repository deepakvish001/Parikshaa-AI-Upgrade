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
    private static class Recipe {
        final List<String> needs;
        final Maker maker;

        Recipe(List<String> needs, Maker maker) {
            this.needs = new ArrayList<>(needs);
            this.maker = maker;
        }
    }

    private final Map<String, Recipe> recipes = new HashMap<>();
    private final Map<String, Part> made = new LinkedHashMap<>();

    boolean add(String name, List<String> needs, Maker maker) {
        return recipes.putIfAbsent(name, new Recipe(needs, maker)) == null;
    }

    Part get(String name) {
        check(name, new ArrayList<>(), new HashSet<>());
        return make(name);
    }

    void closeAll() {
        List<Part> parts = new ArrayList<>(made.values());
        Collections.reverse(parts);
        for (Part part : parts) part.close();
        made.clear();
    }

    private void check(String name, List<String> path, Set<String> fine) {
        if (made.containsKey(name) || fine.contains(name)) return;
        int before = path.indexOf(name);
        if (before >= 0) {
            throw new IllegalArgumentException(
                    "circle " + String.join(" ", path.subList(before, path.size())) + " " + name);
        }
        if (!recipes.containsKey(name)) throw new IllegalArgumentException("missing " + name);
        path.add(name);
        for (String need : recipes.get(name).needs) check(need, path, fine);
        path.remove(path.size() - 1);
        fine.add(name);
    }

    private Part make(String name) {
        if (!made.containsKey(name)) {
            Recipe recipe = recipes.get(name);
            List<Part> parts = new ArrayList<>();
            for (String need : recipe.needs) parts.add(make(need));
            made.put(name, recipe.maker.make(parts));
        }
        return made.get(name);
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

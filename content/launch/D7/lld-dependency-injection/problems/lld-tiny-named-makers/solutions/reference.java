import java.io.*;
import java.util.*;

interface Part {
    String describe();
}

interface Maker {
    Part make(Container container);
}

class Container {
    private final Map<String, Maker> makers = new TreeMap<>();

    boolean put(String name, Maker maker) { return makers.put(name, maker) == null; }

    Part get(String name) {
        Maker maker = makers.get(name);
        if (maker == null) throw new IllegalArgumentException("unknown " + name);
        return maker.make(this);
    }

    boolean has(String name) { return makers.containsKey(name); }

    List<String> names() { return new ArrayList<>(makers.keySet()); }
}

// ---- The program around your classes. ----
class Thing implements Part {
    private static int made = 0;
    private final String text;

    Thing(String name, List<Part> needs) {
        List<String> inside = new ArrayList<>();
        for (Part part : needs) inside.add(show(part));
        text = name + "#" + ++made + (needs.isEmpty() ? "" : "(" + String.join(",", inside) + ")");
    }

    public String describe() { return text; }

    static String show(Part part) { return part == null ? "nothing" : part.describe(); }
}

public class Main {
    static Maker makerOf(String name, List<String> needs) {
        return container -> {
            List<Part> parts = new ArrayList<>();
            for (String need : needs) parts.add(container.get(need));
            return new Thing(name, parts);
        };
    }

    static List<String> words(In in) throws IOException {
        List<String> words = new ArrayList<>();
        for (int k = in.nextInt(); k > 0; k--) words.add(in.next());
        return words;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Container> boxes = new TreeMap<>(Map.of("left", new Container(), "right", new Container()));
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            if (command.equals("both")) {
                String name = in.next();
                Maker maker = makerOf(name, words(in));
                for (Container box : boxes.values()) out.append(box.put(name, maker) ? "new\n" : "replaced\n");
                continue;
            }
            Container box = boxes.get(in.next());
            if (command.equals("names")) {
                List<String> names = box.names();
                out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                names.clear();
                continue;
            }
            String name = in.next();
            if (command.equals("put")) out.append(box.put(name, makerOf(name, words(in))) ? "new\n" : "replaced\n");
            else if (command.equals("has")) out.append(box.has(name) ? "yes\n" : "no\n");
            else {
                try {
                    out.append(Thing.show(box.get(name))).append('\n');
                } catch (IllegalArgumentException e) {
                    out.append(e.getMessage()).append('\n');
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

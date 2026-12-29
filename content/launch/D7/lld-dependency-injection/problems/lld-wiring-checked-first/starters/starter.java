import java.io.*;
import java.util.*;

interface Part {
    String describe();
}

interface Maker {
    Part make(List<Part> needs);
}

class Container {
    boolean put(String name, String lifetime, List<String> needs, Maker maker) { return false; } // TODO

    List<String> check() { return new ArrayList<>(); }

    boolean start() { return false; }

    Part serve(String name) { return null; }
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

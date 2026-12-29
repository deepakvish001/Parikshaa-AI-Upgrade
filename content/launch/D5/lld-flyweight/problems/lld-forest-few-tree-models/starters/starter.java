import java.io.*;
import java.util.*;

interface TreeModel {
    String draw(int x, int y, int height);
}

interface Loader {
    TreeModel load(String species, String colour);
}

class ModelStore {
    ModelStore(Loader loader) {} // TODO

    TreeModel get(String species, String colour) { return null; }

    int made() { return 0; }
}

class Forest {
    Forest(ModelStore store) {}

    boolean plant(int x, int y, String species, String colour, int height) { return false; }

    boolean cut(int x, int y) { return false; }

    void grow(int by) {}

    List<String> draw(int x1, int y1, int x2, int y2) { return new ArrayList<>(); }

    int drawn() { return 0; }
}

// ---- The program around your classes. ----
class NotingLoader implements Loader {
    final List<String> notes = new ArrayList<>();

    public TreeModel load(String species, String colour) {
        notes.add(species + ":" + colour);
        if (colour.equals("black")) return (x, y, height) -> "shadow@" + x + "," + y + "," + height / 2;
        return (x, y, height) -> colour + "-" + species + "@" + x + "," + y + "," + height;
    }
}

public class Main {
    static String show(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NotingLoader loader = new NotingLoader();
        ModelStore store = new ModelStore(loader);
        Forest forest = new Forest(store);
        Map<String, Forest> forests = new HashMap<>();
        forests.put("home", forest);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "forest" -> forest = forests.computeIfAbsent(in.next(), n -> new Forest(store));
                case "plant" -> out.append(forest.plant(in.nextInt(), in.nextInt(), in.next(), in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "cut" -> out.append(forest.cut(in.nextInt(), in.nextInt()) ? "yes\n" : "no\n");
                case "grow" -> forest.grow(in.nextInt());
                case "counts" -> out.append(store.made()).append(' ').append(forest.drawn()).append('\n');
                case "draw" -> out.append(show(forest.draw(in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt()))).append('\n');
                default -> out.append(show(loader.notes)).append('\n');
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

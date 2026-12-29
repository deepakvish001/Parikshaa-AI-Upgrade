import java.io.*;
import java.util.*;

interface TreeModel {
    String draw(int x, int y, int height);
}

interface Loader {
    TreeModel load(String species, String colour);
}

class ModelStore {
    private final Loader loader;
    private final Map<String, TreeModel> models = new HashMap<>();

    ModelStore(Loader loader) { this.loader = loader; }

    TreeModel get(String species, String colour) {
        return models.computeIfAbsent(species + " " + colour, key -> loader.load(species, colour));
    }

    int made() { return models.size(); }
}

class Tree {
    final int x, y;
    final String species, colour;
    int height;

    Tree(int x, int y, String species, String colour, int height) {
        this.x = x;
        this.y = y;
        this.species = species;
        this.colour = colour;
        this.height = height;
    }
}

class Forest {
    private final ModelStore store;
    private final List<Tree> trees = new ArrayList<>();
    private int drawn = 0;

    Forest(ModelStore store) { this.store = store; }

    boolean plant(int x, int y, String species, String colour, int height) {
        for (Tree t : trees) if (t.x == x && t.y == y) return false;
        trees.add(new Tree(x, y, species, colour, height));
        return true;
    }

    boolean cut(int x, int y) { return trees.removeIf(t -> t.x == x && t.y == y); }

    void grow(int by) {
        for (Tree t : trees) t.height += by;
    }

    List<String> draw(int x1, int y1, int x2, int y2) {
        List<String> texts = new ArrayList<>();
        for (Tree t : trees) {
            if (x1 <= t.x && t.x <= x2 && y1 <= t.y && t.y <= y2) {
                texts.add(store.get(t.species, t.colour).draw(t.x, t.y, t.height));
            }
        }
        drawn += texts.size();
        return texts;
    }

    int drawn() { return drawn; }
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

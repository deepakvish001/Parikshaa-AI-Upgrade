import java.io.*;
import java.util.*;

class Page {
    final List<String> items;
    final int version;
    final boolean last;

    Page(List<String> items, int version, boolean last) {
        this.items = items;
        this.version = version;
        this.last = last;
    }
}

interface Source {
    Page fetch(int number);
}

class CatalogueWalk {
    String peek() { return "end"; } // TODO

    String next() { return "end"; }

    boolean resume() { return false; }
}

class Catalogue {
    Catalogue(Source source) {} // TODO

    CatalogueWalk walk(int limit) { return new CatalogueWalk(); }
}

// ---- The program around your classes. ----
class ShopSource implements Source {
    private final int size;
    private final TreeSet<String> names = new TreeSet<>();
    private int version = 1;
    final List<String> asked = new ArrayList<>();

    ShopSource(int size) { this.size = size; }

    void put(String item) { if (names.add(item)) version++; }

    void drop(String item) { if (names.remove(item)) version++; }

    public Page fetch(int number) {
        asked.add(String.valueOf(number));
        List<String> all = new ArrayList<>(names);
        int end = number * size, from = Math.min(end - size, all.size());
        return new Page(all.subList(from, Math.min(end, all.size())), version, end >= all.size());
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        ShopSource source = null;
        Catalogue catalogue = null;
        Map<String, CatalogueWalk> walks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> {
                    source = new ShopSource(in.nextInt());
                    catalogue = new Catalogue(source);
                    walks.clear();
                }
                case "put" -> source.put(in.next());
                case "drop" -> source.drop(in.next());
                case "walk" -> walks.put(in.next(), catalogue.walk(in.nextInt()));
                case "peek" -> out.append(walks.get(in.next()).peek()).append('\n');
                case "next" -> {
                    CatalogueWalk walk = walks.get(in.next());
                    List<String> words = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) words.add(walk.next());
                    out.append(String.join(" ", words)).append('\n');
                }
                case "resume" -> out.append(walks.get(in.next()).resume() ? "yes\n" : "no\n");
                default -> {
                    out.append(source.asked.isEmpty() ? "-" : String.join(" ", source.asked)).append('\n');
                    source.asked.clear();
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

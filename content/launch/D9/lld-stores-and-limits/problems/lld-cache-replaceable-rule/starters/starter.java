import java.io.*;
import java.util.*;

interface EvictionRule {
    void added(String key);
    void used(String key);
    void removed(String key);
    String choose();
}

class OldestFirst implements EvictionRule {
    public void added(String key) {} // TODO
    public void used(String key) {}
    public void removed(String key) {}
    public String choose() { return ""; }
}

class LeastRecent implements EvictionRule {
    public void added(String key) {}
    public void used(String key) {}
    public void removed(String key) {}
    public String choose() { return ""; }
}

class LeastUsed implements EvictionRule {
    public void added(String key) {}
    public void used(String key) {}
    public void removed(String key) {}
    public String choose() { return ""; }
}

class Cache {
    Cache(int capacity, EvictionRule rule) {}

    String get(String key) { return ""; }

    String put(String key, String value) { return ""; }

    boolean remove(String key) { return false; }

    List<String> keys() { return new ArrayList<>(); }

    List<String> resize(int capacity) { return new ArrayList<>(); }

    void setRule(EvictionRule rule) {}
}

// ---- The program around your classes. ----
class LongestName implements EvictionRule {
    static final List<String> calls = new ArrayList<>();
    private final Set<String> known = new TreeSet<>();

    public void added(String key) {
        calls.add("+" + key);
        known.add(key);
    }

    public void used(String key) { calls.add("*" + key); }

    public void removed(String key) {
        calls.add("-" + key);
        known.remove(key);
    }

    public String choose() {
        calls.add("?");
        String best = "";
        for (String key : known) if (key.length() > best.length()) best = key;
        return best;
    }
}

public class Main {
    static EvictionRule make(String kind) {
        return switch (kind) {
            case "oldest" -> new OldestFirst();
            case "recent" -> new LeastRecent();
            case "used" -> new LeastUsed();
            default -> new LongestName();
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Cache> caches = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            String name = what.equals("calls") ? "" : in.next();
            Cache cache = caches.get(name);
            String word = "";
            List<String> words = null;
            switch (what) {
                case "cache" -> {
                    int capacity = in.nextInt();
                    caches.put(name, new Cache(capacity, make(in.next())));
                    continue;
                }
                case "rule" -> {
                    cache.setRule(make(in.next()));
                    continue;
                }
                case "put" -> word = cache.put(in.next(), in.next());
                case "get" -> {
                    word = cache.get(in.next());
                    if (word.isEmpty()) word = "none";
                }
                case "remove" -> word = cache.remove(in.next()) ? "yes" : "no";
                case "keys" -> words = cache.keys();
                case "resize" -> words = cache.resize(in.nextInt());
                default -> words = LongestName.calls;
            }
            if (words != null) {
                word = String.join(" ", words);
                words.clear();
            }
            out.append(word.isEmpty() ? "-" : word).append('\n');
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

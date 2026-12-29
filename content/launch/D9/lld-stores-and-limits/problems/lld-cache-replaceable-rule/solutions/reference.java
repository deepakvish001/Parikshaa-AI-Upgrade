import java.io.*;
import java.util.*;

interface EvictionRule {
    void added(String key);
    void used(String key);
    void removed(String key);
    String choose();
}

class OldestFirst implements EvictionRule {
    private final Set<String> row = new LinkedHashSet<>();

    public void added(String key) { row.add(key); }

    public void used(String key) {}

    public void removed(String key) { row.remove(key); }

    public String choose() { return row.iterator().next(); }
}

class LeastRecent implements EvictionRule {
    private final Set<String> row = new LinkedHashSet<>();

    public void added(String key) { row.add(key); }

    public void used(String key) {
        row.remove(key);
        row.add(key);
    }

    public void removed(String key) { row.remove(key); }

    public String choose() { return row.iterator().next(); }
}

class LeastUsed implements EvictionRule {
    private final Map<String, Integer> uses = new HashMap<>();
    private final Map<String, Integer> last = new HashMap<>();
    private int moment = 0;

    public void added(String key) { used(key); }

    public void used(String key) {
        uses.merge(key, 1, Integer::sum);
        last.put(key, ++moment);
    }

    public void removed(String key) {
        uses.remove(key);
        last.remove(key);
    }

    public String choose() {
        Comparator<String> order = Comparator.comparing(uses::get);
        return Collections.min(uses.keySet(), order.thenComparing(last::get));
    }
}

class Cache {
    private final Map<String, String> values = new LinkedHashMap<>();
    private int capacity;
    private EvictionRule rule;

    Cache(int capacity, EvictionRule rule) {
        this.capacity = capacity;
        this.rule = rule;
    }

    String get(String key) {
        if (!values.containsKey(key)) return "";
        rule.used(key);
        return values.get(key);
    }

    String put(String key, String value) {
        if (values.containsKey(key)) {
            values.put(key, value);
            rule.used(key);
            return "";
        }
        String left = values.size() >= capacity ? evict() : "";
        values.put(key, value);
        rule.added(key);
        return left;
    }

    boolean remove(String key) {
        if (!values.containsKey(key)) return false;
        drop(key);
        return true;
    }

    List<String> keys() { return new ArrayList<>(values.keySet()); }

    List<String> resize(int capacity) {
        this.capacity = capacity;
        List<String> left = new ArrayList<>();
        while (values.size() > capacity) left.add(evict());
        return left;
    }

    void setRule(EvictionRule rule) {
        this.rule = rule;
        for (String key : values.keySet()) rule.added(key);
    }

    private String evict() {
        String key = rule.choose();
        drop(key);
        return key;
    }

    private void drop(String key) {
        values.remove(key);
        rule.removed(key);
    }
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

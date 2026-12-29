import java.io.*;
import java.util.*;

interface Store {
    boolean put(String key, String value);

    String get(String key, String fallback);

    boolean remove(String key);

    List<String> keys();
}

class LineFile {
    private final List<String> lines = new ArrayList<>();

    void append(String line) { lines.add(line); }

    List<String> lines() { return new ArrayList<>(lines); }
}

class MemoryStore implements Store {
    private final Map<String, String> values = new TreeMap<>();

    public boolean put(String key, String value) { return values.put(key, value) == null; }

    public String get(String key, String fallback) { return values.getOrDefault(key, fallback); }

    public boolean remove(String key) { return values.remove(key) != null; }

    public List<String> keys() { return new ArrayList<>(values.keySet()); }
}

class FileStore implements Store {
    private final LineFile file;
    private final Store now = new MemoryStore();

    FileStore(LineFile file) {
        this.file = file;
        for (String line : file.lines()) {
            String[] w = line.split(" ");
            if (w[0].equals("put")) now.put(w[1], w[2]);
            else now.remove(w[1]);
        }
    }

    public boolean put(String key, String value) {
        file.append("put " + key + " " + value);
        return now.put(key, value);
    }

    public String get(String key, String fallback) { return now.get(key, fallback); }

    public boolean remove(String key) {
        boolean there = now.remove(key);
        if (there) file.append("drop " + key);
        return there;
    }

    public List<String> keys() { return now.keys(); }
}

// ---- The program around your classes. ----
public class Main {
    static String ask(Store store, String[] w) {
        switch (w[0]) {
            case "put": return "" + store.put(w[1], w[2]);
            case "get": return store.get(w[1], w[2]);
            case "remove": return "" + store.remove(w[1]);
            default:
                List<String> keys = store.keys();
                String text = keys.isEmpty() ? "-" : String.join(" ", keys);
                keys.clear();
                return text;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        LineFile file = new LineFile();
        Store memory = new MemoryStore(), filed = new FileStore(file);
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().trim().split(" ");
            if (w[0].equals("open")) {
                filed = new FileStore(file);
            } else if (w[0].equals("file")) {
                List<String> lines = file.lines();
                out.append(lines.size()).append(' ').append(lines.isEmpty() ? "-" : lines.get(lines.size() - 1)).append('\n');
            } else {
                String x = ask(memory, w), y = ask(filed, w);
                out.append(x.equals(y) ? x : "memory: " + x + " file: " + y).append('\n');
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

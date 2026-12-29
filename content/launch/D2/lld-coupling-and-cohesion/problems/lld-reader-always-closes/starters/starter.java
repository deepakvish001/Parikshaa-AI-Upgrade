import java.io.*;
import java.util.*;

interface Store {
    int open(String name);

    String next(int handle);

    void close(int handle);
}

interface LineTask {
    boolean take(String line);
}

class LogFile {
    private final Store store;
    private int handle = 0;
    LogFile(Store store) { this.store = store; }
    boolean open(String name) {
        handle = store.open(name);
        return handle != 0;
    }

    String nextLine() { return store.next(handle); }
    void close() {
        store.close(handle);
        handle = 0;
    }
}

class SafeReader {
    private final LogFile file;
    SafeReader(Store store) { file = new LogFile(store); }
    boolean each(String name, LineTask task) {
        return false; // TODO: then build the other methods on it, and LogFile can go
    }

    int count(String name) {
        if (!file.open(name)) return -1;
        int lines = 0;
        while (file.nextLine() != null) lines++;
        file.close();
        return lines;
    }

    List<String> first(String name, int n) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class PrintedStore implements Store {
    final Map<String, List<String>> files = new HashMap<>();
    final Map<Integer, String> names = new HashMap<>();
    final Map<Integer, Iterator<String>> opened = new HashMap<>();
    final StringBuilder out;
    int last = 0, reads = 0;

    PrintedStore(StringBuilder out) { this.out = out; }

    public int open(String name) {
        boolean known = files.containsKey(name);
        out.append(known ? "open " : "missing ").append(name).append('\n');
        if (!known) return 0;
        names.put(++last, name);
        opened.put(last, files.get(name).iterator());
        return last;
    }

    public String next(int handle) {
        reads++;
        Iterator<String> at = opened.get(handle);
        if (at == null) out.append("misuse\n");
        return at != null && at.hasNext() ? at.next() : null;
    }

    public void close(int handle) {
        if (opened.remove(handle) == null) out.append("misuse\n");
        else out.append("close ").append(names.get(handle)).append('\n');
    }
}

public class Main {
    static int find(SafeReader reader, String name, String word) {
        int[] at = {0, 0};
        reader.each(name, line -> {
            at[0]++;
            if (line.equals(word)) at[1] = at[0];
            return at[1] == 0;
        });
        return at[1];
    }

    static String check(SafeReader reader, String name, String word) {
        try {
            boolean found = reader.each(name, line -> {
                if (line.equals(word)) throw new IllegalArgumentException(line);
                return true;
            });
            return found ? "clean" : "no file";
        } catch (IllegalArgumentException error) {
            return "error " + error.getMessage();
        }
    }

    static int pairs(SafeReader reader, String a, String b) {
        int[] equal = {0};
        reader.each(a, x -> {
            reader.each(b, y -> {
                if (x.equals(y)) equal[0]++;
                return true;
            });
            return true;
        });
        return equal[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        PrintedStore store = new PrintedStore(out);
        SafeReader reader = new SafeReader(store);
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            switch (a[0]) {
                case "file" -> {
                    store.files.put(a[1], Arrays.asList(a).subList(2, a.length));
                    continue;
                }
                case "count" -> out.append(reader.count(a[1]));
                case "first" -> {
                    List<String> lines = reader.first(a[1], Integer.parseInt(a[2]));
                    out.append(lines.isEmpty() ? "-" : String.join(" ", lines));
                }
                case "find" -> out.append(find(reader, a[1], a[2]));
                case "check" -> out.append(check(reader, a[1], a[2]));
                case "pairs" -> out.append(pairs(reader, a[1], a[2]));
                default -> out.append("reads ").append(store.reads).append(" open ").append(store.opened.size());
            }
            out.append('\n');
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

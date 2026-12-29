import java.io.*;
import java.util.*;

class Change {
    final String section, text; // text "" = erased

    Change(String section, String text) {
        this.section = section;
        this.text = text;
    }
}

interface Vault {
    void put(int version, List<Change> changes);

    List<Change> get(int version);

    void remove(int version);

    List<Integer> versions();
}

class History {
    History(Vault vault) {} // TODO

    void write(String section, String text) {}

    boolean erase(String section) { return false; }

    List<String> now() { return new ArrayList<>(); }

    int commit() { return 0; }

    List<String> rebuild(int version) { return new ArrayList<>(); }

    boolean goTo(int version) { return false; }

    boolean drop(int version) { return false; }
}

// ---- The program around your classes. ----
class Drawer implements Vault {
    final TreeMap<Integer, List<Change>> lists = new TreeMap<>();

    public void put(int version, List<Change> changes) { lists.put(version, new ArrayList<>(changes)); }

    public List<Change> get(int version) { return new ArrayList<>(lists.get(version)); }

    public void remove(int version) { lists.remove(version); }

    public List<Integer> versions() { return new ArrayList<>(lists.keySet()); }
}

public class Main {
    static String yes(boolean b) { return b ? "yes" : "no"; }

    static String list(List<String> l) { return l.isEmpty() ? "-" : String.join(" ", l); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Drawer vault = new Drawer();
        History h = new History(vault);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), line = null;
            switch (name) {
                case "write" -> h.write(in.next(), in.next());
                case "erase" -> line = yes(h.erase(in.next()));
                case "now" -> line = list(h.now());
                case "commit" -> line = "" + h.commit();
                case "goto" -> line = yes(h.goTo(in.nextInt()));
                case "drop" -> line = yes(h.drop(in.nextInt()));
                case "size" -> {
                    int size = 0;
                    for (List<Change> l : vault.lists.values()) size += l.size();
                    line = "" + size;
                }
                case "reopen" -> h = new History(vault);
                default -> {
                    int v = in.nextInt();
                    if (!vault.lists.containsKey(v)) line = "unknown";
                    else if (name.equals("rebuild")) line = list(h.rebuild(v));
                    else {
                        List<String> words = new ArrayList<>();
                        for (Change c : vault.lists.get(v)) words.add(c.section + (c.text.isEmpty() ? "!" : ":" + c.text));
                        line = list(words);
                    }
                }
            }
            if (line != null) out.append(line).append('\n');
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

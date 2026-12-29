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
    private final Vault vault;
    private TreeMap<String, String> doc;

    History(Vault vault) {
        this.vault = vault;
        this.doc = at(newest());
    }

    void write(String section, String text) { doc.put(section, text); }

    boolean erase(String section) { return doc.remove(section) != null; }

    List<String> now() { return texts(doc); }

    int commit() {
        int newest = newest();
        List<Change> changes = difference(at(newest), doc);
        if (changes.isEmpty()) return 0;
        vault.put(newest + 1, changes);
        return newest + 1;
    }

    List<String> rebuild(int version) { return texts(at(version)); }

    boolean goTo(int version) {
        if (!vault.versions().contains(version)) return false;
        doc = at(version);
        return true;
    }

    boolean drop(int version) {
        List<Integer> versions = vault.versions();
        int i = versions.indexOf(version);
        if (i < 0 || i == versions.size() - 1) return false;
        int following = versions.get(i + 1);
        List<Change> changes = difference(at(version - 1), at(following));
        vault.remove(version);
        vault.put(following, changes);
        return true;
    }

    private int newest() {
        List<Integer> versions = vault.versions();
        return versions.isEmpty() ? 0 : versions.get(versions.size() - 1);
    }

    private TreeMap<String, String> at(int version) {
        TreeMap<String, String> result = new TreeMap<>();
        for (int v : vault.versions()) {
            if (v > version) break;
            for (Change c : vault.get(v)) {
                if (c.text.isEmpty()) result.remove(c.section);
                else result.put(c.section, c.text);
            }
        }
        return result;
    }

    private static List<Change> difference(Map<String, String> before, Map<String, String> after) {
        TreeSet<String> sections = new TreeSet<>(before.keySet());
        sections.addAll(after.keySet());
        List<Change> changes = new ArrayList<>();
        for (String s : sections) {
            String text = after.getOrDefault(s, "");
            if (!text.equals(before.getOrDefault(s, ""))) changes.add(new Change(s, text));
        }
        return changes;
    }

    private static List<String> texts(TreeMap<String, String> doc) {
        List<String> result = new ArrayList<>();
        doc.forEach((section, text) -> result.add(section + ":" + text));
        return result;
    }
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

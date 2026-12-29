import java.io.*;
import java.util.*;

interface Readable {
    List<String> lines();
}

interface Writable extends Readable {
    void add(String line);

    boolean replace(int number, String line);
}

class Draft implements Writable {
    private final List<String> lines = new ArrayList<>();

    public List<String> lines() { return new ArrayList<>(lines); }

    public void add(String line) { lines.add(line); }

    public boolean replace(int number, String line) {
        if (number < 1 || number > lines.size()) return false;
        lines.set(number - 1, line);
        return true;
    }
}

class SealedCopy implements Readable {
    private final List<String> lines;

    SealedCopy(Readable source) { lines = source.lines(); }

    public List<String> lines() { return new ArrayList<>(lines); }
}

class LiveView implements Readable {
    private final Readable source;

    LiveView(Readable source) { this.source = source; }

    public List<String> lines() { return source.lines(); }
}

class Shelf {
    private final Map<String, Readable> papers = new LinkedHashMap<>();

    void add(String name, Readable paper) { papers.put(name, paper); }

    List<String> withWord(String word) {
        List<String> names = new ArrayList<>();
        papers.forEach((name, paper) -> { if (has(paper, word)) names.add(name); });
        return names;
    }

    private boolean has(Readable paper, String word) {
        for (String line : paper.lines()) if (Arrays.asList(line.split(" ")).contains(word)) return true;
        return false;
    }
}

// ---- The program around your classes. ----
class Notice implements Readable {
    private final int k;

    Notice(int k) { this.k = k; }

    public List<String> lines() {
        List<String> lines = new ArrayList<>();
        for (int i = 1; i <= k; i++) lines.add("notice " + i);
        return lines;
    }
}

public class Main {
    static String write(Readable paper, String what, String more) {
        if (!(paper instanceof Writable)) return "read-only";
        Writable open = (Writable) paper;
        try {
            if (what.equals("write")) {
                open.add(more);
                return "added";
            }
            String[] a = more.split(" ", 2);
            return open.replace(Integer.parseInt(a[0]), a[1]) ? "done" : "no-line";
        } catch (IllegalArgumentException e) {
            return "broken";
        }
    }

    static String joined(String by, List<String> all) { return all.isEmpty() ? "-" : String.join(by, all); }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, Readable> papers = new HashMap<>();
        Shelf shelf = new Shelf();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ", 3);
            String name = a[1], more = a.length > 2 ? a[2] : "";
            Readable made = null;
            switch (a[0]) {
                case "draft" -> made = new Draft();
                case "seal" -> made = new SealedCopy(papers.get(more));
                case "view" -> made = new LiveView(papers.get(more));
                case "notice" -> made = new Notice(Integer.parseInt(more));
                case "read" -> out.append(joined(" / ", papers.get(name).lines())).append('\n');
                case "scribble" -> papers.get(name).lines().add(0, "scribble");
                case "find" -> out.append(joined(" ", shelf.withWord(name))).append('\n');
                default -> out.append(write(papers.get(name), a[0], more)).append('\n');
            }
            if (made == null) continue;
            papers.put(name, made);
            shelf.add(name, made);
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

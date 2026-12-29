import java.io.*;
import java.util.*;

interface ReportReader {
    List<String> titles();

    List<String> lines(String title);

    String authorOf(String title);
}

interface ReportWriter {
    boolean write(String title, String line);

    boolean erase(String title);
}

/** Today the store plays both roles itself. */
class ReportStore implements ReportReader, ReportWriter {
    private final Map<String, List<String>> reports = new LinkedHashMap<>();
    private final Map<String, String> authors = new HashMap<>();
    private String author = "-";

    ReportReader reader() { return this; }

    ReportWriter writer(String author) {
        this.author = author;
        return this;
    }

    public List<String> titles() { return new ArrayList<>(reports.keySet()); }

    public List<String> lines(String title) { return reports.getOrDefault(title, new ArrayList<>()); }

    public String authorOf(String title) { return authors.getOrDefault(title, "-"); }

    public boolean write(String title, String line) {
        authors.putIfAbsent(title, author);
        if (!authors.get(title).equals(author)) return false;
        reports.computeIfAbsent(title, t -> new ArrayList<>()).add(line);
        return true;
    }

    public boolean erase(String title) {
        if (!author.equals(authors.get(title))) return false;
        reports.remove(title);
        authors.remove(title);
        return true;
    }
}

// ---- The program around your classes. ----
class Office {
    final ReportStore store = new ReportStore();
    final ReportReader reader = store.reader();
    private final Map<String, ReportWriter> writers = new HashMap<>();

    ReportWriter writer(String author) {
        if (!writers.containsKey(author)) writers.put(author, store.writer(author));
        return writers.get(author);
    }
}

public class Main {
    static String face(Object f, String word) {
        return f instanceof ReportReader && f instanceof ReportWriter ? "both" : word;
    }

    static void spoil(List<String> got) {
        try {
            got.add("junk");
        } catch (UnsupportedOperationException e) {
            // a list that cannot be changed is fine too
        }
    }

    static String show(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Office> offices = new HashMap<>();
        Office now = new Office();
        offices.put("main", now);
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            String a = what.equals("titles") ? "" : in.next();
            String answer = null;
            switch (what) {
                case "use" -> now = offices.computeIfAbsent(a, k -> new Office());
                case "write" -> answer = now.writer(a).write(in.next(), in.next()) ? "ok" : "no";
                case "erase" -> answer = now.writer(a).erase(in.next()) ? "ok" : "no";
                case "titles" -> answer = show(now.reader.titles());
                case "lines" -> answer = show(now.reader.lines(a));
                case "by" -> answer = now.reader.authorOf(a);
                case "spoil" -> {
                    spoil(now.reader.titles());
                    spoil(now.reader.lines(a));
                }
                default -> answer = "reader " + face(now.reader, "read") + " writer " + face(now.writer(a), "write");
            }
            if (answer != null) out.append(answer).append('\n');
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

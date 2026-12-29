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

class Report {
    final String author;
    final List<String> lines = new ArrayList<>();

    Report(String author) { this.author = author; }
}

class ReaderFace implements ReportReader {
    private final Map<String, Report> reports;

    ReaderFace(Map<String, Report> reports) { this.reports = reports; }

    public List<String> titles() { return new ArrayList<>(reports.keySet()); }

    public List<String> lines(String title) {
        Report report = reports.get(title);
        return report == null ? new ArrayList<>() : new ArrayList<>(report.lines);
    }

    public String authorOf(String title) {
        Report report = reports.get(title);
        return report == null ? "-" : report.author;
    }
}

class WriterFace implements ReportWriter {
    private final Map<String, Report> reports;
    private final String author;

    WriterFace(Map<String, Report> reports, String author) {
        this.reports = reports;
        this.author = author;
    }

    public boolean write(String title, String line) {
        Report report = reports.computeIfAbsent(title, t -> new Report(author));
        return report.author.equals(author) && report.lines.add(line);
    }

    public boolean erase(String title) {
        Report report = reports.get(title);
        if (report == null || !report.author.equals(author)) return false;
        reports.remove(title);
        return true;
    }
}

class ReportStore {
    private final Map<String, Report> reports = new LinkedHashMap<>();

    ReportReader reader() { return new ReaderFace(reports); }

    ReportWriter writer(String author) { return new WriterFace(reports, author); }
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

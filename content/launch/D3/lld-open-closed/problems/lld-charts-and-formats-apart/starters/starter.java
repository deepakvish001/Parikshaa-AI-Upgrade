import java.io.*;
import java.util.*;

interface Canvas {
    void title(String text);

    void mark(String label, long size);

    String finish();
}

interface Chart {
    void add(String label, long value);

    void drawOn(Canvas canvas);
}

interface Format {
    Canvas newCanvas();
}

class BarChart implements Chart {
    protected final String title;
    protected final List<String> labels = new ArrayList<>();
    protected final List<Long> values = new ArrayList<>();
    BarChart(String title) { this.title = title; }
    public void add(String label, long value) {
        labels.add(label);
        values.add(value);
    }

    public void drawOn(Canvas canvas) {} // TODO
    long size(int i) { return values.get(i); }
    String line() {
        StringJoiner marks = new StringJoiner(",");
        for (int i = 0; i < labels.size(); i++) marks.add(labels.get(i) + "=" + size(i));
        return title + ":" + marks;
    }

    String csv() {
        StringBuilder text = new StringBuilder(title);
        for (int i = 0; i < labels.size(); i++) text.append(";").append(labels.get(i)).append(";").append(size(i));
        return text.toString();
    }
}

class ShareChart extends BarChart {
    ShareChart(String title) { super(title); }
    long size(int i) {
        long total = 0;
        for (long value : values) total += value;
        return total == 0 ? 0 : values.get(i) * 100 / total;
    }
}

class LineFormat implements Format {
    public Canvas newCanvas() { return null; }
}

class CsvFormat implements Format {
    public Canvas newCanvas() { return null; }
}

class Exporter {
    private final Map<String, Chart> charts = new LinkedHashMap<>();
    private final Map<String, Format> formats = new LinkedHashMap<>();
    boolean addChart(String name, Chart chart) { return charts.putIfAbsent(name, chart) == null; }
    boolean addFormat(String name, Format format) { return formats.putIfAbsent(name, format) == null; }
    String export(String chartName, String formatName) {
        Chart chart = charts.get(chartName);
        Format format = formats.get(formatName);
        if (chart instanceof BarChart) {
            if (format instanceof LineFormat) return ((BarChart) chart).line();
            if (format instanceof CsvFormat) return ((BarChart) chart).csv();
        }
        return "unknown";
    }

    List<String> exportAll(String chartName) {
        List<String> texts = new ArrayList<>();
        if (charts.containsKey(chartName)) for (String name : formats.keySet()) texts.add(export(chartName, name));
        return texts;
    }
}

// ---- The program around your classes. ----
class RunningChart implements Chart {
    private final String title;
    private final List<String> labels = new ArrayList<>();
    private final List<Long> sums = new ArrayList<>();
    private long sum = 0;

    RunningChart(String title) { this.title = title; }

    public void add(String label, long value) {
        labels.add(label);
        sums.add(sum += value);
    }

    public void drawOn(Canvas canvas) {
        canvas.title(title);
        for (int i = 0; i < labels.size(); i++) canvas.mark(labels.get(i), sums.get(i));
    }
}

class TagFormat implements Format, Canvas {
    private final StringBuilder text = new StringBuilder();

    public Canvas newCanvas() { return new TagFormat(); }

    public void title(String title) { text.append("<").append(title).append(">"); }

    public void mark(String label, long size) { text.append("[" + label + "|" + size + "]"); }

    public String finish() { return text.toString(); }
}

class PeakFormat implements Format, Canvas {
    private String title = "", best = "";
    private long most = -1;

    public Canvas newCanvas() { return new PeakFormat(); }

    public void title(String text) { title = text; }

    public void mark(String label, long size) {
        if (size <= most) return;
        most = size;
        best = label;
    }

    public String finish() { return title + "^" + best; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Exporter exporter = new Exporter();
        Map<String, Chart> charts = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            switch (command) {
                case "bar", "share", "running" -> {
                    String title = in.next();
                    Chart chart = command.equals("bar") ? new BarChart(title)
                        : command.equals("share") ? new ShareChart(title) : new RunningChart(title);
                    charts.putIfAbsent(name, chart);
                    out.append(exporter.addChart(name, chart) ? "yes\n" : "no\n");
                }
                case "row" -> charts.get(name).add(in.next(), in.nextLong());
                case "export" -> out.append(exporter.export(name, in.next())).append('\n');
                case "all" -> {
                    List<String> texts = exporter.exportAll(name);
                    out.append(texts.isEmpty() ? "-" : String.join(" ", texts)).append('\n');
                }
                default -> {
                    Format format = command.equals("line") ? new LineFormat() : command.equals("csv") ? new CsvFormat()
                        : command.equals("tag") ? new TagFormat() : new PeakFormat();
                    out.append(exporter.addFormat(name, format) ? "yes\n" : "no\n");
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

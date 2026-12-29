import java.io.*;
import java.util.*;

class Row {
    final String name;
    final long amount;

    Row(String name, long amount) {
        this.name = name;
        this.amount = amount;
    }
}

abstract class Exporter {
    Exporter(int perPage) {} // TODO

    abstract String header(int page);

    abstract String row(int number, String name, long amount);

    abstract String footer(int count, long sum);

    boolean keeps(String name, long amount) { return true; }

    List<String> exportRows(List<Row> rows) { return new ArrayList<>(); }
}

class CsvExporter extends Exporter {
    CsvExporter(int perPage) { super(perPage); }

    String header(int page) { return ""; }

    String row(int number, String name, long amount) { return ""; }

    String footer(int count, long sum) { return ""; }
}

class TextExporter extends Exporter {
    TextExporter(int perPage, long least) { super(perPage); }

    String header(int page) { return ""; }

    String row(int number, String name, long amount) { return ""; }

    String footer(int count, long sum) { return ""; }
}

// ---- The program around your classes. ----
class TagExporter extends Exporter {
    TagExporter(int perPage) { super(perPage); }

    String header(int page) { return "[h " + page + "]"; }

    String row(int number, String name, long amount) { return "[r " + number + " " + name + " " + amount + "]"; }

    String footer(int count, long sum) { return "[f " + count + " " + sum + "]"; }

    @Override
    boolean keeps(String name, long amount) { return amount % 2 == 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<Row> rows = new ArrayList<>();
        Exporter exporter = new CsvExporter(3);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "row" -> rows.add(new Row(in.next(), in.nextLong()));
                case "clear" -> rows.clear();
                case "csv" -> exporter = new CsvExporter(in.nextInt());
                case "text" -> exporter = new TextExporter(in.nextInt(), in.nextLong());
                case "tags" -> exporter = new TagExporter(in.nextInt());
                default -> {
                    for (String text : exporter.exportRows(rows)) out.append(text).append('\n');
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

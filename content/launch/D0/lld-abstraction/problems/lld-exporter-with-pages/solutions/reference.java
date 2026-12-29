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
    private final int perPage;

    Exporter(int perPage) { this.perPage = perPage; }

    abstract String header(int page);

    abstract String row(int number, String name, long amount);

    abstract String footer(int count, long sum);

    boolean keeps(String name, long amount) { return true; }

    List<String> exportRows(List<Row> rows) {
        List<Row> kept = new ArrayList<>();
        for (Row r : rows) if (keeps(r.name, r.amount)) kept.add(r);
        List<String> lines = new ArrayList<>();
        int at = 0, page = 0;
        do {
            lines.add(header(++page));
            int count = 0;
            long sum = 0;
            while (at < kept.size() && count < perPage) {
                Row r = kept.get(at++);
                lines.add(row(at, r.name, r.amount));
                count++;
                sum += r.amount;
            }
            lines.add(footer(count, sum));
        } while (at < kept.size());
        return lines;
    }
}

class CsvExporter extends Exporter {
    CsvExporter(int perPage) { super(perPage); }

    String header(int page) { return "name,amount"; }

    String row(int number, String name, long amount) { return name + "," + amount; }

    String footer(int count, long sum) { return "#" + count + "," + sum; }
}

class TextExporter extends Exporter {
    private final long least;

    TextExporter(int perPage, long least) {
        super(perPage);
        this.least = least;
    }

    String header(int page) { return "Page " + page; }

    String row(int number, String name, long amount) { return number + ". " + name + " " + amount; }

    String footer(int count, long sum) { return count + " rows, " + sum + " rupees"; }

    @Override
    boolean keeps(String name, long amount) { return amount >= least; }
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

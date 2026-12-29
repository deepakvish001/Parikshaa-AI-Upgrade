import java.io.*;
import java.util.*;

class Row {
    final int day;
    final String item;
    final int amount;

    Row(int day, String item, int amount) {
        this.day = day;
        this.item = item;
        this.amount = amount;
    }
}

interface Driver {
    void save(Row row);

    List<Row> readAll();

    boolean can(String skill);

    List<Row> readDays(int from, int to);

    int sumDays(int from, int to);
}

abstract class Report {
    private final Driver driver;

    Report(Driver driver) { this.driver = driver; }

    void record(int day, String item, int amount) { driver.save(new Row(day, item, amount)); }

    List<Row> rowsBetween(int from, int to) {
        if (driver.can("days")) return driver.readDays(from, to);
        List<Row> found = new ArrayList<>();
        for (Row row : driver.readAll()) {
            if (from <= row.day && row.day <= to) found.add(row);
        }
        return found;
    }

    int totalBetween(int from, int to) {
        if (driver.can("sum")) return driver.sumDays(from, to);
        int sum = 0;
        for (Row row : rowsBetween(from, to)) sum += row.amount;
        return sum;
    }

    abstract List<String> lines(int from, int to);
}

class TotalReport extends Report {
    TotalReport(Driver driver) { super(driver); }

    List<String> lines(int from, int to) {
        int now = totalBetween(from, to);
        return List.of("now:" + now, "before:" + before(from, to));
    }

    private int before(int from, int to) {
        int start = from - (to - from + 1), end = from - 1;
        return end < 1 ? 0 : totalBetween(Math.max(1, start), end);
    }
}

class TopReport extends Report {
    private final int count;

    TopReport(Driver driver, int count) {
        super(driver);
        this.count = count;
    }

    List<String> lines(int from, int to) {
        Map<String, Integer> sums = new TreeMap<>();
        for (Row row : rowsBetween(from, to)) sums.merge(row.item, row.amount, Integer::sum);
        List<String> best = new ArrayList<>(sums.keySet());
        best.sort((a, b) -> sums.get(b) - sums.get(a));
        List<String> texts = new ArrayList<>();
        for (String item : best.subList(0, Math.min(count, best.size()))) texts.add(item + ":" + sums.get(item));
        return texts;
    }
}

// ---- The program around your classes. ----
class Shelf implements Driver {
    private final String name;
    private final StringBuilder out;
    final Set<String> skills = new HashSet<>();
    final List<Row> rows = new ArrayList<>();

    Shelf(String name, StringBuilder out) {
        this.name = name;
        this.out = out;
    }

    public void save(Row row) { rows.add(row); }

    public boolean can(String skill) { return skills.contains(skill); }

    public List<Row> readAll() {
        out.append(name).append(" readAll ").append(rows.size()).append('\n');
        return rows;
    }

    private List<Row> days(String skill, int from, int to) {
        if (!can(skill)) throw new IllegalArgumentException("this driver cannot " + skill);
        List<Row> found = new ArrayList<>();
        for (Row row : rows) if (from <= row.day && row.day <= to) found.add(row);
        return found;
    }

    public List<Row> readDays(int from, int to) {
        List<Row> found = days("days", from, to);
        out.append(name).append(" readDays ").append(found.size()).append('\n');
        return found;
    }

    public int sumDays(int from, int to) {
        int sum = 0;
        for (Row row : days("sum", from, to)) sum += row.amount;
        out.append(name).append(" sumDays\n");
        return sum;
    }
}

public class Main {
    static String show(List<Row> rows) {
        StringJoiner text = new StringJoiner(" ").setEmptyValue("-");
        for (Row r : rows) text.add(r.day + "/" + r.item + "/" + r.amount);
        return text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Shelf> drivers = new HashMap<>();
        Map<String, Report> reports = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next(), answer = null;
            switch (name) {
                case "driver" -> {
                    Shelf shelf = new Shelf(key, out);
                    String s = in.next();
                    if (s.equals("both")) shelf.skills.addAll(List.of("days", "sum"));
                    else shelf.skills.add(s);
                    drivers.put(key, shelf);
                }
                case "learn" -> drivers.get(key).skills.add(in.next());
                case "total" -> reports.put(key, new TotalReport(drivers.get(in.next())));
                case "top" -> reports.put(key, new TopReport(drivers.get(in.next()), in.nextInt()));
                case "sale" -> reports.get(key).record(in.nextInt(), in.next(), in.nextInt());
                case "lines" -> {
                    List<String> texts = reports.get(key).lines(in.nextInt(), in.nextInt());
                    answer = texts.isEmpty() ? "-" : String.join(" ", texts);
                }
                case "rows" -> answer = show(reports.get(key).rowsBetween(in.nextInt(), in.nextInt()));
                case "sum" -> answer = "" + reports.get(key).totalBetween(in.nextInt(), in.nextInt());
                default -> answer = show(drivers.get(key).rows);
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

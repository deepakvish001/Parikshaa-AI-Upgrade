import java.io.*;
import java.util.*;

class Expense {
    final int day, amount;
    final String category;

    Expense(int day, String category, int amount) {
        this.day = day;
        this.category = category;
        this.amount = amount;
    }
}

class Parsed {
    final Expense expense;
    final String error; // "" when expense is there

    private Parsed(Expense expense, String error) {
        this.expense = expense;
        this.error = error;
    }

    static Parsed good(Expense expense) { return new Parsed(expense, ""); }

    static Parsed bad(String error) { return new Parsed(null, error); }
}

interface Check {
    String problem(Expense expense);
}

interface ExpenseStore {
    boolean save(Expense expense);
}

interface Report {
    void saved(int row, Expense expense);

    void failed(int row, String stage, String why);
}

class RowParser {
    Parsed parse(String row) {
        String[] words = row.split(" ");
        if (words.length != 3) return Parsed.bad("columns");
        if (!isNumber(words[0]) || !isNumber(words[2])) return Parsed.bad("number");
        return Parsed.good(new Expense(Integer.parseInt(words[0]), words[1], Integer.parseInt(words[2])));
    }

    private boolean isNumber(String word) { return word.matches("[0-9]+"); }
}

class LimitCheck implements Check {
    private final int most;

    LimitCheck(int most) { this.most = most; }

    public String problem(Expense expense) {
        if (expense.day < 1 || expense.day > 31) return "day";
        return expense.amount < 1 || expense.amount > most ? "amount" : "";
    }
}

class LineReport implements Report {
    private final List<String> lines = new ArrayList<>();
    private final Map<String, Integer> failures = new HashMap<>();
    private int saved = 0;

    public void saved(int row, Expense expense) { saved++; }

    public void failed(int row, String stage, String why) {
        failures.merge(stage, 1, Integer::sum);
        lines.add(row + " " + stage + " " + why);
    }

    List<String> lines() { return new ArrayList<>(lines); }

    String summary() {
        StringBuilder text = new StringBuilder("saved " + saved);
        for (String stage : List.of("parse", "check", "save")) {
            text.append(' ').append(stage).append(' ').append(failures.getOrDefault(stage, 0));
        }
        return text.toString();
    }
}

class Importer {
    private final RowParser parser;
    private final Check check;
    private final ExpenseStore store;
    private final Report report;

    Importer(RowParser parser, Check check, ExpenseStore store, Report report) {
        this.parser = parser;
        this.check = check;
        this.store = store;
        this.report = report;
    }

    int run(List<String> rows) {
        int done = 0;
        for (int i = 0; i < rows.size(); i++) if (take(i + 1, rows.get(i))) done++;
        return done;
    }

    private boolean take(int number, String row) {
        Parsed parsed = parser.parse(row);
        if (!parsed.error.isEmpty()) return refuse(number, "parse", parsed.error);
        String problem = check.problem(parsed.expense);
        if (!problem.isEmpty()) return refuse(number, "check", problem);
        if (!store.save(parsed.expense)) return refuse(number, "save", "refused");
        report.saved(number, parsed.expense);
        return true;
    }

    private boolean refuse(int number, String stage, String why) {
        report.failed(number, stage, why);
        return false;
    }
}

// ---- The program around your classes. ----
class BanCheck implements Check {
    private final String category;

    BanCheck(String category) { this.category = category; }

    public String problem(Expense expense) { return expense.category.equals(category) ? "banned" : ""; }
}

class RoomStore implements ExpenseStore {
    private int room;

    RoomStore(int room) { this.room = room; }

    public boolean save(Expense expense) {
        if (room == 0) return false;
        room--;
        return true;
    }
}

class SumReport implements Report {
    long rupees = 0;
    int bad = 0;

    public void saved(int row, Expense expense) { rupees += expense.amount; }

    public void failed(int row, String stage, String why) { bad++; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Check check = new LimitCheck(1000);
        ExpenseStore store = new RoomStore(100);
        List<String> rows = new ArrayList<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] parts = in.readLine().trim().split(" ", 2);
            switch (parts[0]) {
                case "row" -> rows.add(parts[1]);
                case "most" -> check = new LimitCheck(Integer.parseInt(parts[1]));
                case "ban" -> check = new BanCheck(parts[1]);
                case "room" -> store = new RoomStore(Integer.parseInt(parts[1]));
                case "run" -> {
                    LineReport report = new LineReport();
                    new Importer(new RowParser(), check, store, report).run(rows);
                    for (String text : report.lines()) out.append(text).append('\n');
                    out.append(report.summary()).append('\n');
                    rows = new ArrayList<>();
                }
                default -> {
                    SumReport report = new SumReport();
                    int done = new Importer(new RowParser(), check, store, report).run(rows);
                    out.append(done + " " + report.rupees + " " + report.bad + "\n");
                    rows = new ArrayList<>();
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

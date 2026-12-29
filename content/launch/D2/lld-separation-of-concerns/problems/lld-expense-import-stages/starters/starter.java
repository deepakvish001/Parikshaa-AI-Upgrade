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
    Parsed parse(String row) { return Parsed.bad("columns"); } // TODO
}

class LimitCheck implements Check {
    LimitCheck(int most) {}

    public String problem(Expense expense) { return ""; }
}

class LineReport implements Report {
    public void saved(int row, Expense expense) {}

    public void failed(int row, String stage, String why) {}

    List<String> lines() { return new ArrayList<>(); }

    String summary() { return ""; }
}

class Importer {
    private final ExpenseStore store;
    private final Report report;

    Importer(RowParser parser, Check check, ExpenseStore store, Report report) {
        this.store = store;
        this.report = report;
    }

    // The old run: everything in one loop, and one word for every mistake.
    int run(List<String> rows) {
        int done = 0, number = 0;
        for (String row : rows) {
            number++;
            try {
                String[] words = row.split(" ");
                Expense expense = new Expense(Integer.parseInt(words[0]), words[1], Integer.parseInt(words[2]));
                if (expense.day > 31 || expense.amount > 1000) throw new IllegalArgumentException("limit");
                store.save(expense);
                report.saved(number, expense);
                done++;
            } catch (RuntimeException e) {
                report.failed(number, "row", "bad");
            }
        }
        return done;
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

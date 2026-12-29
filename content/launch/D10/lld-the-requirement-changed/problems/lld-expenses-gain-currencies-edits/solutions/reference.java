import java.io.*;
import java.util.*;

interface Rates {
    long rateOn(String currency, int day);
}

class RateTable implements Rates {
    private final Map<String, TreeMap<Integer, Long>> rates = new HashMap<>();

    void setRate(String currency, int day, long rate) {
        rates.computeIfAbsent(currency, c -> new TreeMap<>()).put(day, rate);
    }

    public long rateOn(String currency, int day) {
        if (currency.equals("inr")) return 1;
        TreeMap<Integer, Long> days = rates.get(currency);
        Map.Entry<Integer, Long> entry = days == null ? null : days.floorEntry(day);
        return entry == null ? 0 : entry.getValue();
    }
}

class Expense {
    private final String payer, currency;
    private final List<Long> amounts = new ArrayList<>();
    private List<String> sharers;
    private int day;
    private boolean removed = false;

    Expense(int day, String payer, long amount, String currency, List<String> sharers) {
        this.payer = payer;
        this.currency = currency;
        change(day, amount, sharers);
    }

    final void change(int day, long amount, List<String> sharers) {
        this.day = day;
        amounts.add(amount);
        this.sharers = new ArrayList<>(sharers);
    }

    void remove() {
        removed = true;
        amounts.add(0L);
    }

    boolean isRemoved() { return removed; }

    int day() { return day; }

    String currency() { return currency; }

    List<Long> amounts() { return new ArrayList<>(amounts); }

    void split(long rate, Map<String, Long> balance) {
        long value = amounts.get(amounts.size() - 1) * rate;
        balance.merge(payer, value, Long::sum);
        long share = value / sharers.size(), extra = value % sharers.size();
        for (int i = 0; i < sharers.size(); i++) balance.merge(sharers.get(i), i < extra ? -share - 1 : -share, Long::sum);
    }
}

class ExpenseBook {
    private final List<String> people;
    private final Rates rates;
    private final Map<String, Expense> expenses = new LinkedHashMap<>();

    ExpenseBook(List<String> people, Rates rates) {
        this.people = new ArrayList<>(people);
        this.rates = rates;
    }

    private Expense open(String id) {
        Expense expense = expenses.get(id);
        return expense == null || expense.isRemoved() ? null : expense;
    }

    boolean add(String id, int day, String payer, long amount, String currency, List<String> sharers) {
        if (expenses.containsKey(id) || rates.rateOn(currency, day) == 0) return false;
        expenses.put(id, new Expense(day, payer, amount, currency, sharers));
        return true;
    }

    boolean edit(String id, int day, long amount, List<String> sharers) {
        Expense expense = open(id);
        if (expense == null || rates.rateOn(expense.currency(), day) == 0) return false;
        expense.change(day, amount, sharers);
        return true;
    }

    boolean remove(String id) {
        Expense expense = open(id);
        if (expense == null) return false;
        expense.remove();
        return true;
    }

    List<Long> balances(int day) {
        Map<String, Long> balance = new HashMap<>();
        for (String person : people) balance.put(person, 0L);
        for (Expense e : expenses.values())
            if (!e.isRemoved() && e.day() <= day) e.split(rates.rateOn(e.currency(), e.day()), balance);
        List<Long> answer = new ArrayList<>();
        for (String person : people) answer.add(balance.get(person));
        return answer;
    }

    List<Long> history(String id) {
        return expenses.containsKey(id) ? expenses.get(id).amounts() : new ArrayList<>();
    }
}

// ---- The program around your classes. ----
class FeeRates implements Rates {
    private final Rates inner;

    FeeRates(Rates inner) { this.inner = inner; }

    public long rateOn(String currency, int day) {
        long rate = inner.rateOn(currency, day);
        return rate == 0 || currency.equals("inr") ? rate : rate + 1;
    }
}

public class Main {
    static List<String> names(In in) throws IOException {
        List<String> names = new ArrayList<>();
        for (int n = in.nextInt(); n > 0; n--) names.add(in.next());
        return names;
    }

    static String text(List<Long> numbers) {
        StringJoiner row = new StringJoiner(" ").setEmptyValue("-");
        for (long x : numbers) row.add("" + x);
        return row.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        RateTable table = null;
        ExpenseBook book = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("book")) {
                boolean plain = in.next().equals("plain");
                table = new RateTable();
                book = new ExpenseBook(names(in), plain ? table : new FeeRates(table));
            } else if (name.equals("rate")) {
                table.setRate(in.next(), in.nextInt(), in.nextLong());
            } else if (name.equals("balances")) {
                out.append(text(book.balances(in.nextInt()))).append('\n');
            } else if (name.equals("history")) {
                out.append(text(book.history(in.next()))).append('\n');
            } else {
                String id = in.next();
                boolean done;
                if (name.equals("remove")) {
                    done = book.remove(id);
                } else {
                    int day = in.nextInt();
                    String payer = name.equals("add") ? in.next() : "";
                    long amount = in.nextLong();
                    String currency = name.equals("add") ? in.next() : "";
                    List<String> names = names(in);
                    done = name.equals("add") ? book.add(id, day, payer, amount, currency, names) : book.edit(id, day, amount, names);
                    Collections.reverse(names);
                }
                out.append(done ? "yes\n" : "no\n");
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

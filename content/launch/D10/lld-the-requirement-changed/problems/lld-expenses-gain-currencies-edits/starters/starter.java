import java.io.*;
import java.util.*;

interface Rates {
    long rateOn(String currency, int day);
}

class RateTable implements Rates {
    void setRate(String currency, int day, long rate) {} // TODO: new, the rates from a day on
    public long rateOn(String currency, int day) { return 1; }
}

// Today: every expense is in rupees, and nothing is ever corrected.
class ExpenseBook {
    private final List<String> people;
    private final Rates rates; // new: not used yet
    private final Map<String, Long> balance = new HashMap<>();
    private final Set<String> ids = new HashSet<>();

    ExpenseBook(List<String> people, Rates rates) {
        this.people = people;
        this.rates = rates;
        for (String person : people) balance.put(person, 0L);
    }

    boolean add(String id, int day, String payer, long amount, String currency, List<String> sharers) {
        if (!ids.add(id)) return false;
        balance.merge(payer, amount, Long::sum);
        long share = amount / sharers.size();
        long extra = amount % sharers.size();
        for (int i = 0; i < sharers.size(); i++) {
            balance.merge(sharers.get(i), -share, Long::sum);
            if (i < extra) balance.merge(sharers.get(i), -1L, Long::sum);
        }
        return true;
    }

    List<Long> balances(int day) {
        List<Long> answer = new ArrayList<>();
        for (String person : people) answer.add(balance.get(person));
        return answer;
    }

    // new
    boolean edit(String id, int day, long amount, List<String> sharers) { return false; }
    boolean remove(String id) { return false; }
    List<Long> history(String id) { return new ArrayList<>(); }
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

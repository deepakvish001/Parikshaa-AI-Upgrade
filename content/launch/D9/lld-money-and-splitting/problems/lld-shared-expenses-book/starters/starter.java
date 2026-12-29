import java.io.*;
import java.util.*;

interface Split {
    List<Long> shares(long total, int count);
}

class EqualSplit implements Split {
    public List<Long> shares(long total, int count) { return new ArrayList<>(); } // TODO
}

class ExactSplit implements Split {
    ExactSplit(List<Long> amounts) {}

    public List<Long> shares(long total, int count) { return new ArrayList<>(); }
}

class PercentSplit implements Split {
    PercentSplit(List<Long> percents) {}

    public List<Long> shares(long total, int count) { return new ArrayList<>(); }
}

class ExpenseBook {
    boolean addMember(String name) { return false; }

    boolean addExpense(String payer, long amount, List<String> names, Split split) { return false; }

    long balance(String name) { return 0; }

    long owes(String from, String to) { return 0; }
}

// ---- The program around your classes. ----
class FixedSplit implements Split {
    private final long each;

    FixedSplit(long each) { this.each = each; }

    public List<Long> shares(long total, int count) { return new ArrayList<>(Collections.nCopies(count, each)); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        ExpenseBook book = new ExpenseBook();
        Map<String, Split> splits = new HashMap<>();
        List<Long> given = new ArrayList<>();
        List<String> names = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("new")) {
                book = new ExpenseBook();
                continue;
            }
            String a = in.next();
            switch (name) {
                case "member" -> out.append(book.addMember(a) ? "yes" : "no").append('\n');
                case "equal" -> splits.put(a, new EqualSplit());
                case "fixed" -> splits.put(a, new FixedSplit(in.nextLong()));
                case "exact", "percent" -> {
                    given.clear();
                    for (int k = in.nextInt(); k > 0; k--) given.add(in.nextLong());
                    splits.put(a, name.equals("exact") ? new ExactSplit(given) : new PercentSplit(given));
                }
                case "spend" -> {
                    long amount = in.nextLong();
                    Split split = splits.get(in.next());
                    names.clear();
                    for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
                    out.append(book.addExpense(a, amount, names, split) ? "yes" : "no").append('\n');
                }
                case "balance" -> out.append(book.balance(a)).append('\n');
                default -> out.append(book.owes(a, in.next())).append('\n');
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

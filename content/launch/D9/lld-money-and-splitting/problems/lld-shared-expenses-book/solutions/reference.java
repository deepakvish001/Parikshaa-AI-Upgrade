import java.io.*;
import java.util.*;

interface Split {
    List<Long> shares(long total, int count);
}

class Sums {
    static long of(List<Long> parts) {
        long sum = 0;
        for (long part : parts) sum += part;
        return sum;
    }

    /** The rupees that rounding left over go to the first people. */
    static List<Long> withRest(List<Long> parts, long total) {
        long rest = total - of(parts);
        for (int i = 0; i < rest; i++) parts.set(i, parts.get(i) + 1);
        return parts;
    }
}

class EqualSplit implements Split {
    public List<Long> shares(long total, int count) {
        return Sums.withRest(new ArrayList<>(Collections.nCopies(count, total / count)), total);
    }
}

class ExactSplit implements Split {
    private final List<Long> amounts;

    ExactSplit(List<Long> amounts) { this.amounts = new ArrayList<>(amounts); }

    public List<Long> shares(long total, int count) {
        boolean fits = amounts.size() == count && Sums.of(amounts) == total;
        return fits ? new ArrayList<>(amounts) : new ArrayList<>();
    }
}

class PercentSplit implements Split {
    private final List<Long> percents;

    PercentSplit(List<Long> percents) { this.percents = new ArrayList<>(percents); }

    public List<Long> shares(long total, int count) {
        List<Long> parts = new ArrayList<>();
        if (percents.size() != count || Sums.of(percents) != 100) return parts;
        for (long p : percents) parts.add(total * p / 100);
        return Sums.withRest(parts, total);
    }
}

class ExpenseBook {
    private final Map<String, Long> balances = new HashMap<>();
    private final Map<String, Long> debts = new HashMap<>();

    boolean addMember(String name) { return balances.putIfAbsent(name, 0L) == null; }

    boolean addExpense(String payer, long amount, List<String> names, Split split) {
        if (!balances.containsKey(payer) || !balances.keySet().containsAll(names)) return false;
        List<Long> parts = split.shares(amount, names.size());
        if (parts.size() != names.size() || Sums.of(parts) != amount) return false;
        balances.merge(payer, amount, Long::sum);
        for (int i = 0; i < parts.size(); i++) {
            balances.merge(names.get(i), -parts.get(i), Long::sum);
            debts.merge(names.get(i) + " " + payer, parts.get(i), Long::sum);
        }
        return true;
    }

    long balance(String name) { return balances.getOrDefault(name, 0L); }

    long owes(String from, String to) {
        long there = debts.getOrDefault(from + " " + to, 0L);
        long back = debts.getOrDefault(to + " " + from, 0L);
        return Math.max(0, there - back);
    }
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

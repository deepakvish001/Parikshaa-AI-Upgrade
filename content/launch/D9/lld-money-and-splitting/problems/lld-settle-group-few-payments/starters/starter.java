import java.io.*;
import java.util.*;

class Payment {
    final String payer, receiver;
    final long amount;

    Payment(String payer, String receiver, long amount) {
        this.payer = payer;
        this.receiver = receiver;
        this.amount = amount;
    }
}

interface Planner {
    List<Payment> plan(Map<String, Long> balances);
}

class FewPayments implements Planner {
    public List<Payment> plan(Map<String, Long> balances) { return new ArrayList<>(); } // TODO
}

class Group {
    Group(Planner planner) {}

    boolean join(String name) { return false; }

    boolean spend(String payer, long amount, List<String> names) { return false; }

    boolean pay(String payer, String receiver, long amount) { return false; }

    boolean leave(String name) { return false; }

    long balance(String name) { return 0; }

    void usePlanner(Planner planner) {}

    List<Payment> suggest() { return new ArrayList<>(); }

    List<Payment> settle() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class FirstCollects implements Planner {
    public List<Payment> plan(Map<String, Long> balances) {
        List<Payment> payments = new ArrayList<>();
        TreeMap<String, Long> all = new TreeMap<>(balances);
        for (String n : all.keySet())
            if (all.get(n) < 0 && !n.equals(all.firstKey())) payments.add(new Payment(n, all.firstKey(), -all.get(n)));
        for (String n : all.keySet())
            if (all.get(n) > 0 && !n.equals(all.firstKey())) payments.add(new Payment(all.firstKey(), n, all.get(n)));
        balances.clear();
        return payments;
    }
}

public class Main {
    static String show(List<Payment> payments) {
        StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
        for (Payment p : payments) line.add(p.payer + ">" + p.receiver + ":" + p.amount);
        return line.toString();
    }

    static String word(boolean done) { return done ? "ok" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Group> groups = new HashMap<>();
        Group group = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String answer = null;
            switch (in.next()) {
                case "group" -> group = groups.computeIfAbsent(in.next(), g -> new Group(new FewPayments()));
                case "plan" -> group.usePlanner(in.next().equals("few") ? new FewPayments() : new FirstCollects());
                case "join" -> answer = word(group.join(in.next()));
                case "leave" -> answer = word(group.leave(in.next()));
                case "pay" -> answer = word(group.pay(in.next(), in.next(), in.nextLong()));
                case "spend" -> {
                    String payer = in.next();
                    long amount = in.nextLong();
                    List<String> names = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
                    answer = word(group.spend(payer, amount, names));
                }
                case "balance" -> answer = "" + group.balance(in.next());
                case "suggest" -> answer = show(group.suggest());
                default -> answer = show(group.settle());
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

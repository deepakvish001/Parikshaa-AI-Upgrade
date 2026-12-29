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
    public List<Payment> plan(Map<String, Long> balances) {
        TreeMap<String, Long> left = new TreeMap<>(balances);
        List<Payment> payments = new ArrayList<>();
        left.values().removeIf(b -> b == 0);
        while (!left.isEmpty()) {
            Payment next = nextPayment(left);
            left.merge(next.payer, next.amount, Long::sum);
            left.merge(next.receiver, -next.amount, Long::sum);
            left.values().removeIf(b -> b == 0);
            payments.add(next);
        }
        return payments;
    }

    private Payment nextPayment(TreeMap<String, Long> left) {
        String payer = left.firstKey(), receiver = left.firstKey();
        for (String p : left.keySet()) {
            long owes = -left.get(p);
            if (owes < 0) continue;
            for (String r : left.keySet()) if (left.get(r) == owes) return new Payment(p, r, owes);
        }
        for (String name : left.keySet()) {
            if (left.get(name) < left.get(payer)) payer = name;
            if (left.get(name) > left.get(receiver)) receiver = name;
        }
        return new Payment(payer, receiver, Math.min(-left.get(payer), left.get(receiver)));
    }
}

class Group {
    private final Map<String, Long> balances = new TreeMap<>();
    private Planner planner;

    Group(Planner planner) { this.planner = planner; }

    boolean join(String name) { return balances.putIfAbsent(name, 0L) == null; }

    boolean spend(String payer, long amount, List<String> names) {
        if (!balances.containsKey(payer) || !balances.keySet().containsAll(names)) return false;
        if (new HashSet<>(names).size() < names.size()) return false;
        long share = amount / names.size(), extra = amount % names.size();
        add(payer, amount);
        for (int i = 0; i < names.size(); i++) add(names.get(i), -share - (i < extra ? 1 : 0));
        return true;
    }

    boolean pay(String payer, String receiver, long amount) {
        if (payer.equals(receiver) || !balances.containsKey(payer) || !balances.containsKey(receiver)) return false;
        add(payer, amount);
        add(receiver, -amount);
        return true;
    }

    boolean leave(String name) { return balances.remove(name, 0L); }

    long balance(String name) { return balances.getOrDefault(name, 0L); }

    void usePlanner(Planner planner) { this.planner = planner; }

    List<Payment> suggest() { return planner.plan(new TreeMap<>(balances)); }

    List<Payment> settle() {
        List<Payment> payments = suggest();
        for (Payment p : payments) pay(p.payer, p.receiver, p.amount);
        return payments;
    }

    private void add(String name, long amount) { balances.merge(name, amount, Long::sum); }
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

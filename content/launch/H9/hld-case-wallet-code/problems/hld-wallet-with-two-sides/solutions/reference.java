import java.io.*;
import java.util.*;

/** One change of an account, under the request's own key. */
record Line(String key, long change) {}

/** An account's day: the balance just before it, and its changes in order. */
record Page(long start, List<Line> lines) {}

class Ledger {
    private record Entry(int day, String key, long change, long after) {}

    private static class Payment {
        final String giver, taker;
        final long total, fee;
        long refunded = 0;

        Payment(String giver, String taker, long total, long fee) {
            this.giver = giver;
            this.taker = taker;
            this.total = total;
            this.fee = fee;
        }
    }

    private final long limit, rate;
    private final Map<String, Long> now = new HashMap<>();
    private final Map<String, List<Entry>> entries = new HashMap<>();
    private final Map<String, List<Object>> used = new HashMap<>(); // key -> the request that used it up
    private final Map<String, Payment> payments = new HashMap<>();
    private final Map<String, Long> spent = new HashMap<>(); // "giver day" -> the sum of that day

    Ledger(long limit, long rate) {
        this.limit = limit;
        this.rate = rate;
    }

    /** One side of a request. The two methods write all sides of it, or nothing. */
    private void write(String key, int day, String name, long change) {
        if (change == 0) return;
        long after = now.merge(name, change, Long::sum);
        entries.computeIfAbsent(name, n -> new ArrayList<>()).add(new Entry(day, key, change, after));
    }

    String pay(String key, int day, String giver, String taker, long amount) {
        List<Object> request = List.of("pay", giver, taker, amount);
        if (used.containsKey(key)) return used.get(key).equals(request) ? "done" : "clash";
        long fee = 0;
        if (!giver.equals("bank")) {
            long sum = spent.getOrDefault(giver + " " + day, 0L) + amount;
            if (balance(giver) < amount) return "short";
            if (sum > limit) return "limit";
            spent.put(giver + " " + day, sum);
            fee = amount * rate / 1000;
        }
        used.put(key, request);
        payments.put(key, new Payment(giver, taker, amount, fee));
        write(key, day, giver, -amount);
        write(key, day, taker, amount - fee);
        write(key, day, "market", fee);
        return "done";
    }

    String refund(String key, int day, String paid, long amount) {
        List<Object> request = List.of("refund", paid, amount);
        if (used.containsKey(key)) return used.get(key).equals(request) ? "done" : "clash";
        Payment p = payments.get(paid);
        if (p == null) return "unknown";
        long after = p.refunded + amount;
        if (after > p.total) return "over";
        long back = p.fee * after / p.total - p.fee * p.refunded / p.total;
        if (balance(p.taker) < amount - back) return "short";
        used.put(key, request);
        p.refunded = after;
        write(key, day, p.giver, amount);
        write(key, day, p.taker, back - amount);
        write(key, day, "market", -back);
        return "done";
    }

    long balance(String name) {
        return now.getOrDefault(name, 0L);
    }

    Page page(String name, int day) {
        List<Entry> all = entries.getOrDefault(name, List.of());
        int at = 0, end = all.size(); // the first entry of this day or later is from at to end
        while (at < end) {
            int middle = (at + end) / 2;
            if (all.get(middle).day < day) at = middle + 1;
            else end = middle;
        }
        long start = at > 0 ? all.get(at - 1).after : 0;
        List<Line> lines = new ArrayList<>();
        for (; at < all.size() && all.get(at).day == day; at++) lines.add(new Line(all.get(at).key, all.get(at).change));
        return new Page(start, lines);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Ledger ledger = new Ledger(Long.parseLong(s[0]), Long.parseLong(s[1]));
        Set<String> names = new TreeSet<>(List.of("bank", "market"));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "pay" -> {
                    names.add(w[3]);
                    names.add(w[4]);
                    out.append(w[1]).append(' ').append(ledger.pay(w[1], Integer.parseInt(w[2]), w[3], w[4], Long.parseLong(w[5])));
                }
                case "refund" -> out.append(w[1]).append(' ').append(ledger.refund(w[1], Integer.parseInt(w[2]), w[3], Long.parseLong(w[4])));
                case "balance" -> out.append(w[1]).append(' ').append(ledger.balance(w[1]));
                case "page" -> {
                    Page page = ledger.page(w[1], Integer.parseInt(w[2]));
                    out.append(w[1]).append(' ').append(page.start());
                    for (Line line : page.lines()) out.append(String.format(" %s:%+d", line.key(), line.change()));
                }
                default -> out.append("total ").append(names.stream().mapToLong(ledger::balance).sum());
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

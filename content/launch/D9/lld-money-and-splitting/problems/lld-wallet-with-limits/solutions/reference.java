import java.io.*;
import java.util.*;

interface Limit {
    boolean allows(int day, long amount);

    void spent(int day, long amount);
}

class DayLimit implements Limit {
    private final long most;
    private int lastDay = 0;
    private long sum = 0;

    DayLimit(long most) { this.most = most; }

    public boolean allows(int day, long amount) { return (day == lastDay ? sum : 0) + amount <= most; }

    public void spent(int day, long amount) {
        if (day != lastDay) sum = 0;
        lastDay = day;
        sum += amount;
    }
}

/** One spending is one unit, whatever the amount. */
class CountLimit implements Limit {
    private final DayLimit units;

    CountLimit(long most) { units = new DayLimit(most); }

    public boolean allows(int day, long amount) { return units.allows(day, 1); }

    public void spent(int day, long amount) { units.spent(day, 1); }
}

class Wallet {
    private final long most;
    private final List<Limit> limits = new ArrayList<>();
    private final List<String> entries = new ArrayList<>();
    private long balance = 0;

    Wallet(long most) { this.most = most; }

    void addLimit(Limit limit) { limits.add(limit); }

    String add(int day, long amount) {
        if (!hasRoom(amount)) return "full";
        move("add", amount, amount);
        return "ok";
    }

    String pay(int day, long amount) {
        String refusal = refusal(day, amount);
        if (!refusal.isEmpty()) return refusal;
        spend("pay", day, amount);
        return "ok";
    }

    String send(int day, long amount, Wallet other) {
        String refusal = refusal(day, amount);
        if (!refusal.isEmpty()) return refusal;
        if (!other.hasRoom(amount)) return "full";
        spend("sent", day, amount);
        other.move("got", amount, amount);
        return "ok";
    }

    long balance() { return balance; }

    List<String> statement(int count) {
        return new ArrayList<>(entries.subList(Math.max(0, entries.size() - count), entries.size()));
    }

    private boolean hasRoom(long amount) { return balance + amount <= most; }

    private String refusal(int day, long amount) {
        if (amount > balance) return "low";
        for (Limit limit : limits) if (!limit.allows(day, amount)) return "limit";
        return "";
    }

    private void spend(String kind, int day, long amount) {
        move(kind, amount, -amount);
        for (Limit limit : limits) limit.spent(day, amount);
    }

    private void move(String kind, long amount, long change) {
        balance += change;
        entries.add(kind + ":" + amount + ":" + balance);
    }
}

// ---- The program around your classes. ----
class Guard implements Limit {
    private final long top;
    long calls = 0, sum = 0;

    Guard(long top) { this.top = top; }

    public boolean allows(int day, long amount) { return amount <= top; }

    public void spent(int day, long amount) {
        calls++;
        sum += amount;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Wallet> wallets = new HashMap<>();
        Map<String, Limit> limits = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            Wallet w = wallets.get(who);
            switch (name) {
                case "wallet" -> wallets.put(who, new Wallet(in.nextLong()));
                case "daily" -> limits.put(who, new DayLimit(in.nextLong()));
                case "times" -> limits.put(who, new CountLimit(in.nextLong()));
                case "guard" -> limits.put(who, new Guard(in.nextLong()));
                case "limit" -> w.addLimit(limits.get(in.next()));
                case "add" -> out.append(w.add(in.nextInt(), in.nextLong())).append('\n');
                case "pay" -> out.append(w.pay(in.nextInt(), in.nextLong())).append('\n');
                case "send" -> out.append(w.send(in.nextInt(), in.nextLong(), wallets.get(in.next()))).append('\n');
                case "balance" -> out.append(w.balance()).append('\n');
                case "statement" -> {
                    List<String> entries = w.statement(in.nextInt());
                    out.append(entries.isEmpty() ? "-" : String.join(" ", entries)).append('\n');
                    entries.clear();
                }
                default -> {
                    Guard guard = (Guard) limits.get(who);
                    out.append(guard.calls).append(' ').append(guard.sum).append('\n');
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

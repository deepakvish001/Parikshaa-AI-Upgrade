import java.io.*;
import java.util.*;

interface Limit {
    boolean allows(int day, long amount);

    void spent(int day, long amount);
}

class DayLimit implements Limit {
    DayLimit(long most) {} // TODO

    public boolean allows(int day, long amount) { return false; }

    public void spent(int day, long amount) {}
}

class CountLimit implements Limit {
    CountLimit(long most) {}

    public boolean allows(int day, long amount) { return false; }

    public void spent(int day, long amount) {}
}

class Wallet {
    Wallet(long most) {}

    void addLimit(Limit limit) {}

    String add(int day, long amount) { return ""; }

    String pay(int day, long amount) { return ""; }

    String send(int day, long amount, Wallet other) { return ""; }

    long balance() { return 0; }

    List<String> statement(int count) { return new ArrayList<>(); }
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

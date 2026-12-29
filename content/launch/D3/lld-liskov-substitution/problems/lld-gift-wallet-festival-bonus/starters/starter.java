import java.io.*;
import java.util.*;

interface Wallet {
    long balance();

    boolean pay(long amount);
}

interface Rechargeable extends Wallet {
    void recharge(long amount);
}

class RechargeWallet implements Rechargeable {
    private long balance;
    RechargeWallet(long balance) { this.balance = balance; }
    public long balance() { return balance; }
    public boolean pay(long amount) {
        if (amount > balance) return false;
        balance -= amount;
        return true;
    }

    public void recharge(long amount) { balance += amount; }
}

// TODO: the child refuses what its parent promised
class GiftWallet extends RechargeWallet {
    GiftWallet(long balance) { super(balance); }
    @Override
    public void recharge(long amount) {
        throw new IllegalArgumentException("no money goes into a gift wallet");
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Wallet> wallets = new LinkedHashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> wallets.put(in.next(), new RechargeWallet(in.nextLong()));
                case "gift" -> wallets.put(in.next(), new GiftWallet(in.nextLong()));
                case "pay" -> out.append(wallets.get(in.next()).pay(in.nextLong()) ? "paid\n" : "refused\n");
                case "balance" -> out.append(wallets.get(in.next()).balance()).append('\n');
                case "bonus" -> {
                    long amount = in.nextLong();
                    for (Wallet w : wallets.values()) {
                        if (!(w instanceof Rechargeable)) continue;
                        try {
                            ((Rechargeable) w).recharge(amount);
                        } catch (IllegalArgumentException e) {
                            out.append("broken\n");
                        }
                    }
                }
                default -> {
                    List<String> names = new ArrayList<>();
                    wallets.forEach((n, w) -> { if (w instanceof Rechargeable) names.add(n); });
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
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

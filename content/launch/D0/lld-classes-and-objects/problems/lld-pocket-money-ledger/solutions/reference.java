import java.io.*;
import java.util.*;

class Ledger {
    private final String owner;
    private final List<String> lines = new ArrayList<>();
    private int balance = 0;

    Ledger(String owner) { this.owner = owner; }

    String owner() { return owner; }

    void earn(int amount, String note) {
        balance += amount;
        lines.add("+" + amount + " " + note + " " + balance);
    }

    boolean spend(int amount, String note) {
        if (amount > balance) return false;
        balance -= amount;
        lines.add("-" + amount + " " + note + " " + balance);
        return true;
    }

    boolean sendTo(Ledger other, int amount) {
        if (other == this || !spend(amount, "to_" + other.owner)) return false;
        other.earn(amount, "from_" + owner);
        return true;
    }

    int balance() { return balance; }

    List<String> history() { return new ArrayList<>(lines); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Ledger> ledgers = new HashMap<>();
        Map<Ledger, String> labels = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            Ledger ledger = ledgers.get(id);
            switch (command) {
                case "open" -> ledgers.put(id, new Ledger(in.next()));
                case "earn" -> ledger.earn(in.nextInt(), in.next());
                case "spend" -> out.append(ledger.spend(in.nextInt(), in.next()) ? "ok\n" : "refused\n");
                case "send" -> out.append(ledger.sendTo(ledgers.get(in.next()), in.nextInt()) ? "ok\n" : "refused\n");
                case "balance" -> out.append(ledger.balance()).append('\n');
                case "history" -> {
                    List<String> lines = ledger.history();
                    out.append(lines.isEmpty() ? "-" : String.join(", ", lines)).append('\n');
                    lines.clear();
                }
                case "label" -> labels.put(ledger, in.next());
                default -> out.append(labels.getOrDefault(ledger, "-")).append('\n');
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

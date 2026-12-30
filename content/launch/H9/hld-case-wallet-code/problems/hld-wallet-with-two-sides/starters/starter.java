import java.io.*;
import java.util.*;

/** One change of an account, under the request's own key. */
record Line(String key, long change) {}

/** An account's day: the balance just before it, and its changes in order. */
record Page(long start, List<Line> lines) {}

class Ledger {
    Ledger(long limit, long rate) {
        // TODO: the balances, the entries, the keys that are used up
    }

    String pay(String key, int day, String giver, String taker, long amount) {
        return "done";
    }

    String refund(String key, int day, String paid, long amount) {
        return "done";
    }

    long balance(String name) {
        return 0;
    }

    Page page(String name, int day) {
        return new Page(0, List.of());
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

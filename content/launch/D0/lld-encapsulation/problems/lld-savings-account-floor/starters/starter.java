import java.io.*;
import java.util.*;

class SavingsAccount {
    SavingsAccount(long opening, long floor) {} // TODO

    boolean deposit(long amount) { return false; }

    boolean withdraw(long amount) { return false; }

    boolean setFloor(long newFloor) { return false; }

    long balance() { return 0; }

    long available() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, SavingsAccount> accounts = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            if (name.equals("open")) {
                accounts.put(who, new SavingsAccount(in.nextLong(), in.nextLong()));
                continue;
            }
            SavingsAccount account = accounts.get(who);
            switch (name) {
                case "balance" -> out.append(account.balance());
                case "available" -> out.append(account.available());
                case "deposit" -> out.append(account.deposit(in.nextLong()) ? "yes" : "no");
                case "withdraw" -> out.append(account.withdraw(in.nextLong()) ? "yes" : "no");
                default -> out.append(account.setFloor(in.nextLong()) ? "yes" : "no");
            }
            out.append('\n');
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

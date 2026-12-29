import java.io.*;
import java.util.*;

class SavingsAccount {
    private long balance;
    private long floor;

    SavingsAccount(long opening, long floor) {
        this.balance = opening;
        this.floor = floor;
    }

    boolean deposit(long amount) {
        if (amount < 1) return false;
        balance += amount;
        return true;
    }

    boolean withdraw(long amount) {
        if (amount < 1 || amount > available()) return false;
        balance -= amount;
        return true;
    }

    boolean setFloor(long newFloor) {
        if (newFloor < 0 || newFloor > balance) return false;
        floor = newFloor;
        return true;
    }

    long balance() { return balance; }

    long available() { return balance - floor; }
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

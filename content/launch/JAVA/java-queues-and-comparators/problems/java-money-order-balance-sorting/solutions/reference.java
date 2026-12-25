import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<Account> accounts = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            int id = in.nextInt();
            int balance = in.nextInt();
            accounts.add(new Account(id, balance));
        }
        Comparator<Account> order = Ledger.byBalance();
        Account first = Collections.min(accounts, order);
        Account last = Collections.max(accounts, order);
        accounts.sort(order);
        StringBuilder out = new StringBuilder();
        for (Account a : accounts) out.append(a.id).append(' ');
        out.setLength(out.length() - 1);
        out.append('\n').append(first.id).append(' ').append(last.id);
        System.out.println(out);
    }
}

class Account {
    final int id;
    final int balance;

    Account(int id, int balance) {
        this.id = id;
        this.balance = balance;
    }
}

class Ledger {
    static Comparator<Account> byBalance() {
        return (a, b) -> {
            int c = Integer.compare(a.balance, b.balance);
            return c != 0 ? c : Integer.compare(a.id, b.id);
        };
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

import java.io.*;
import java.util.*;

interface PayMethod {
    boolean pay(long amount);

    long left();
}

class Cash implements PayMethod {
    private long money;

    Cash(long inHand) { money = inHand; }

    public boolean pay(long amount) {
        if (amount > money) return false;
        money -= amount;
        return true;
    }

    public long left() { return money; }
}

class Upi implements PayMethod {
    private final long limit;
    private long balance;

    Upi(long balance, long limit) {
        this.balance = balance;
        this.limit = limit;
    }

    public boolean pay(long amount) {
        if (amount > limit || amount > balance) return false;
        balance -= amount;
        return true;
    }

    public long left() { return balance; }
}

class Khata implements PayMethod {
    private final long limit;
    private long owed = 0;

    Khata(long limit) { this.limit = limit; }

    public boolean pay(long amount) {
        if (owed + amount > limit) return false;
        owed += amount;
        return true;
    }

    public long left() { return limit - owed; }
}

class Counter {
    private long taken = 0, refused = 0;

    boolean collect(long amount, PayMethod method) {
        boolean paid = method.pay(amount);
        if (paid) taken += amount;
        else refused++;
        return paid;
    }

    long taken() { return taken; }

    long refused() { return refused; }
}

// ---- The program around your classes. ----
class Coupons implements PayMethod {
    private long count;
    private final long worth;

    Coupons(long count, long worth) {
        this.count = count;
        this.worth = worth;
    }

    public boolean pay(long amount) {
        if (count == 0 || amount > worth) return false;
        count--;
        return true;
    }

    public long left() { return count * worth; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Counter counter = new Counter();
        Map<String, PayMethod> methods = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "cash" -> methods.put(in.next(), new Cash(in.nextLong()));
                case "upi" -> methods.put(in.next(), new Upi(in.nextLong(), in.nextLong()));
                case "khata" -> methods.put(in.next(), new Khata(in.nextLong()));
                case "coupons" -> methods.put(in.next(), new Coupons(in.nextLong(), in.nextLong()));
                case "bill" -> {
                    PayMethod method = methods.get(in.next());
                    out.append(counter.collect(in.nextLong(), method) ? "paid\n" : "refused\n");
                }
                case "left" -> out.append(methods.get(in.next()).left()).append('\n');
                case "taken" -> out.append(counter.taken()).append('\n');
                default -> out.append(counter.refused()).append('\n');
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

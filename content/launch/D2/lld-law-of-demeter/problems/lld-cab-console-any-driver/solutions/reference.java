import java.io.*;
import java.util.*;

interface Driver {
    boolean pay(long amount);

    long left();
}

class CardDriver implements Driver {
    private long card, cash;

    CardDriver(long card, long cash) {
        this.card = card;
        this.cash = cash;
    }

    public boolean pay(long amount) {
        if (card >= amount) {
            card -= amount;
            return true;
        }
        if (cash >= amount) {
            cash -= amount;
            return true;
        }
        return false;
    }

    public long left() { return card + cash; }
}

class Console {
    private long collected = 0;
    private int refused = 0;

    boolean collect(Driver driver, long amount) {
        boolean paid = driver.pay(amount);
        if (paid) collected += amount;
        else refused++;
        return paid;
    }

    long collected() { return collected; }

    int refused() { return refused; }
}

// ---- The program around your classes. ----
class FleetDriver implements Driver {
    private long account;
    int asked = 0;

    FleetDriver(long account) { this.account = account; }

    public boolean pay(long amount) {
        asked++;
        if (account < amount) return false;
        account -= amount;
        return true;
    }

    public long left() { return account; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Console console = new Console();
        Map<String, Driver> drivers = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "driver" -> drivers.put(in.next(), new CardDriver(in.nextLong(), in.nextLong()));
                case "fleet" -> drivers.put(in.next(), new FleetDriver(in.nextLong()));
                case "fee" -> out.append(console.collect(drivers.get(in.next()), in.nextLong()) ? "paid\n" : "refused\n");
                case "left" -> out.append(drivers.get(in.next()).left()).append('\n');
                case "asked" -> out.append(((FleetDriver) drivers.get(in.next())).asked).append('\n');
                case "collected" -> out.append(console.collected()).append('\n');
                default -> out.append(console.refused()).append('\n');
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

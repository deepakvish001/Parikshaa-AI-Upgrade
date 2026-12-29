import java.io.*;
import java.util.*;

interface Driver {
    boolean pay(long amount);

    long left();
}

class Card {
    long balance;

    Card(long balance) { this.balance = balance; }
}

class Wallet {
    final Card card;
    long cash;

    Wallet(Card card, long cash) {
        this.card = card;
        this.cash = cash;
    }
}

class CardDriver implements Driver {
    final Wallet wallet;

    CardDriver(long card, long cash) { wallet = new Wallet(new Card(card), cash); }

    public boolean pay(long amount) { return false; } // TODO

    public long left() { return wallet.card.balance + wallet.cash; }
}

class Console {
    private long collected = 0;
    private int refused = 0;

    boolean collect(Driver driver, long amount) {
        if (driver instanceof CardDriver) {
            Card card = ((CardDriver) driver).wallet.card;
            if (card.balance >= amount) {
                card.balance -= amount;
                collected += amount;
                return true;
            }
        }
        refused++;
        return false;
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

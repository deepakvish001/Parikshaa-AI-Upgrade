import java.io.*;
import java.util.*;

interface Till {
    boolean charge(String who, int amount);
}

class Cinema {
    Cinema(Till till, int holdFor) {} // TODO

    boolean addShow(String show) { return false; }

    int addSeats(String show, String kind, int price, int count) { return 0; }

    int hold(String show, String who, List<Integer> seats, int now) { return 0; }

    String pay(int number, int now) { return ""; }

    boolean release(int number, int now) { return false; }

    List<Integer> free(String show, String kind, int now) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Wallets implements Till {
    final Map<String, Integer> money = new HashMap<>();
    private final StringBuilder out;

    Wallets(StringBuilder out) { this.out = out; }

    public boolean charge(String who, int amount) {
        boolean ok = money.getOrDefault(who, 0) >= amount;
        if (ok) money.merge(who, -amount, Integer::sum);
        out.append("till ").append(who).append(' ').append(amount).append(ok ? " yes\n" : " no\n");
        return ok;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Wallets till = null;
        Cinema cinema = null;
        List<Integer> seats = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String line;
            switch (in.next()) {
                case "new" -> {
                    till = new Wallets(out);
                    cinema = new Cinema(till, in.nextInt());
                    continue;
                }
                case "wallet" -> {
                    till.money.merge(in.next(), in.nextInt(), Integer::sum);
                    continue;
                }
                case "show" -> line = cinema.addShow(in.next()) ? "yes" : "no";
                case "seats" -> line = "" + cinema.addSeats(in.next(), in.next(), in.nextInt(), in.nextInt());
                case "hold" -> {
                    String show = in.next(), who = in.next();
                    int now = in.nextInt();
                    seats.clear();
                    for (int k = in.nextInt(); k > 0; k--) seats.add(in.nextInt());
                    line = "" + cinema.hold(show, who, seats, now);
                }
                case "pay" -> line = cinema.pay(in.nextInt(), in.nextInt());
                case "release" -> line = cinema.release(in.nextInt(), in.nextInt()) ? "yes" : "no";
                default -> {
                    StringBuilder list = new StringBuilder();
                    for (int n : cinema.free(in.next(), in.next(), in.nextInt())) list.append(' ').append(n);
                    line = list.length() == 0 ? "-" : list.substring(1);
                }
            }
            out.append(line).append('\n');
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

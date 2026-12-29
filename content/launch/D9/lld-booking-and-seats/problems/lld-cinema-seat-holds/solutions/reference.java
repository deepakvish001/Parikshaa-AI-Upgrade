import java.io.*;
import java.util.*;

interface Till {
    boolean charge(String who, int amount);
}

enum State { OPEN, PAID, RELEASED }

class Hold {
    final String who;
    final int amount;
    private final int until;
    State state = State.OPEN;

    Hold(String who, int amount, int until) {
        this.who = who;
        this.amount = amount;
        this.until = until;
    }

    boolean isOpen(int now) { return state == State.OPEN && now < until; }

    boolean blocks(int now) { return state == State.PAID || isOpen(now); }
}

class Seat {
    final String kind;
    final int price;
    private Hold last;

    Seat(String kind, int price) {
        this.kind = kind;
        this.price = price;
    }

    boolean isFree(int now) { return last == null || !last.blocks(now); }

    void take(Hold hold) { last = hold; }
}

class Cinema {
    private final Till till;
    private final int holdFor;
    private final Map<String, List<Seat>> shows = new HashMap<>();
    private final List<Hold> holds = new ArrayList<>();

    Cinema(Till till, int holdFor) {
        this.till = till;
        this.holdFor = holdFor;
    }

    boolean addShow(String show) { return shows.putIfAbsent(show, new ArrayList<>()) == null; }

    int addSeats(String show, String kind, int price, int count) {
        List<Seat> seats = shows.get(show);
        if (seats == null || seats.stream().anyMatch(s -> s.kind.equals(kind))) return 0;
        int first = seats.size() + 1;
        for (int i = 0; i < count; i++) seats.add(new Seat(kind, price));
        return first;
    }

    int hold(String show, String who, List<Integer> seats, int now) {
        List<Seat> all = shows.get(show);
        if (all == null) return 0;
        List<Seat> chosen = new ArrayList<>();
        int amount = 0;
        for (int n : seats) {
            if (n < 1 || n > all.size() || !all.get(n - 1).isFree(now)) return 0;
            chosen.add(all.get(n - 1));
            amount += all.get(n - 1).price;
        }
        Hold hold = new Hold(who, amount, now + holdFor);
        for (Seat seat : chosen) seat.take(hold);
        holds.add(hold);
        return holds.size();
    }

    private Hold find(int number) { return number >= 1 && number <= holds.size() ? holds.get(number - 1) : null; }

    String pay(int number, int now) {
        Hold hold = find(number);
        if (hold == null) return "unknown";
        if (hold.state == State.PAID) return "paid";
        if (!hold.isOpen(now)) return "over";
        if (!till.charge(hold.who, hold.amount)) return "declined";
        hold.state = State.PAID;
        return "ok";
    }

    boolean release(int number, int now) {
        Hold hold = find(number);
        if (hold == null || !hold.isOpen(now)) return false;
        hold.state = State.RELEASED;
        return true;
    }

    List<Integer> free(String show, String kind, int now) {
        List<Integer> numbers = new ArrayList<>();
        List<Seat> seats = shows.getOrDefault(show, List.of());
        for (int i = 0; i < seats.size(); i++) {
            if (seats.get(i).kind.equals(kind) && seats.get(i).isFree(now)) numbers.add(i + 1);
        }
        return numbers;
    }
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

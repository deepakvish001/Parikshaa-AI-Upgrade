import java.io.*;
import java.util.*;

interface Tariff {
    long nightPrice(long base, int day);
}

class Hotel {
    Hotel(Tariff tariff) {} // TODO

    boolean addType(String type, int rooms, long base) { return false; }

    void setTariff(Tariff tariff) {}

    int free(String type, int arrive, int leave) { return 0; }

    int book(String type, int arrive, int leave) { return 0; }

    boolean change(int number, int arrive, int leave) { return false; }

    boolean cancel(int number) { return false; }

    List<Long> prices(int number) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Plain implements Tariff {
    public long nightPrice(long base, int day) { return base; }
}

class Season implements Tariff {
    private final int first, last, percent;

    Season(int first, int last, int percent) {
        this.first = first;
        this.last = last;
        this.percent = percent;
    }

    public long nightPrice(long base, int day) {
        return base + (first <= day && day <= last ? base * percent / 100 : 0);
    }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    static String joined(List<Long> prices) {
        StringBuilder row = new StringBuilder();
        for (long price : prices) row.append(row.length() == 0 ? "" : " ").append(price);
        prices.clear();
        return row.length() == 0 ? "-" : row.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Hotel hotel = new Hotel(new Plain());
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "plain" -> hotel.setTariff(new Plain());
                case "season" -> hotel.setTariff(new Season(in.nextInt(), in.nextInt(), in.nextInt()));
                case "type" -> out.append(word(hotel.addType(in.next(), in.nextInt(), in.nextInt()))).append('\n');
                case "free" -> out.append(hotel.free(in.next(), in.nextInt(), in.nextInt())).append('\n');
                case "book" -> out.append(hotel.book(in.next(), in.nextInt(), in.nextInt())).append('\n');
                case "change" -> out.append(word(hotel.change(in.nextInt(), in.nextInt(), in.nextInt()))).append('\n');
                case "cancel" -> out.append(word(hotel.cancel(in.nextInt()))).append('\n');
                default -> out.append(joined(hotel.prices(in.nextInt()))).append('\n');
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

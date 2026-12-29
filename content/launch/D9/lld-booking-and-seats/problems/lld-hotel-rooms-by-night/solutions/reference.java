import java.io.*;
import java.util.*;

interface Tariff {
    long nightPrice(long base, int day);
}

class RoomType {
    private final int rooms;
    private final Map<Integer, Integer> taken = new HashMap<>();
    final long base;

    RoomType(int rooms, long base) {
        this.rooms = rooms;
        this.base = base;
    }

    int free(int day) { return rooms - taken.getOrDefault(day, 0); }

    void take(int day, int count) { taken.merge(day, count, Integer::sum); }
}

class Booking {
    private final RoomType type;
    private Map<Integer, Long> nights = new TreeMap<>();

    Booking(RoomType type) { this.type = type; }

    boolean fits(int arrive, int leave) {
        for (int day = arrive; day < leave; day++) {
            if (!nights.containsKey(day) && type.free(day) == 0) return false;
        }
        return true;
    }

    void moveTo(int arrive, int leave, Tariff tariff) {
        Map<Integer, Long> old = nights;
        nights = new TreeMap<>();
        for (int day : old.keySet()) type.take(day, -1);
        for (int day = arrive; day < leave; day++) {
            type.take(day, 1);
            nights.put(day, old.containsKey(day) ? old.get(day) : (Long) tariff.nightPrice(type.base, day));
        }
    }

    List<Long> prices() { return new ArrayList<>(nights.values()); }
}

class Hotel {
    private final Map<String, RoomType> types = new HashMap<>();
    private final Map<Integer, Booking> bookings = new HashMap<>();
    private Tariff tariff;
    private int last = 0;

    Hotel(Tariff tariff) { this.tariff = tariff; }

    boolean addType(String type, int rooms, long base) {
        return types.putIfAbsent(type, new RoomType(rooms, base)) == null;
    }

    void setTariff(Tariff tariff) { this.tariff = tariff; }

    int free(String type, int arrive, int leave) {
        RoomType rooms = types.get(type);
        if (rooms == null) return 0;
        int least = rooms.free(arrive);
        for (int day = arrive; day < leave; day++) least = Math.min(least, rooms.free(day));
        return least;
    }

    int book(String type, int arrive, int leave) {
        if (free(type, arrive, leave) == 0) return 0;
        bookings.put(++last, new Booking(types.get(type)));
        change(last, arrive, leave);
        return last;
    }

    boolean change(int number, int arrive, int leave) {
        Booking booking = bookings.get(number);
        if (booking == null || !booking.fits(arrive, leave)) return false;
        booking.moveTo(arrive, leave, tariff);
        return true;
    }

    boolean cancel(int number) {
        Booking booking = bookings.remove(number);
        if (booking == null) return false;
        booking.moveTo(0, 0, tariff);
        return true;
    }

    List<Long> prices(int number) {
        Booking booking = bookings.get(number);
        return booking == null ? new ArrayList<>() : booking.prices();
    }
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

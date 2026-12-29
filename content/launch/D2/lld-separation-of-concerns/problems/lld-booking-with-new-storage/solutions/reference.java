import java.io.*;
import java.util.*;

class Booking {
    final String id, room;
    final int start, end;

    Booking(String id, String room, int start, int end) {
        this.id = id;
        this.room = room;
        this.start = start;
        this.end = end;
    }
}

interface BookingStore {
    void add(Booking booking);

    void remove(String id);

    List<Booking> all();
}

interface Output {
    void line(String text);
}

class MemoryStore implements BookingStore {
    private final List<Booking> bookings = new ArrayList<>();

    public void add(Booking booking) { bookings.add(booking); }

    public void remove(String id) { bookings.removeIf(b -> b.id.equals(id)); }

    public List<Booking> all() { return new ArrayList<>(bookings); }
}

class BookingDesk {
    private final BookingStore store;

    BookingDesk(BookingStore store) { this.store = store; }

    String book(String id, String room, int start, int end) {
        if (start >= end) return "bad-time";
        if (find(id) != null) return "same-id";
        Booking wanted = new Booking(id, room, start, end);
        if (clashes(wanted)) return "clash";
        store.add(wanted);
        return "booked";
    }

    String move(String id, int start, int end) {
        Booking old = find(id);
        if (old == null) return "unknown";
        if (start >= end) return "bad-time";
        Booking wanted = new Booking(id, old.room, start, end);
        if (clashes(wanted)) return "clash";
        store.remove(id);
        store.add(wanted);
        return "moved";
    }

    String cancel(String id) {
        if (find(id) == null) return "unknown";
        store.remove(id);
        return "cancelled";
    }

    List<Booking> day(String room) {
        List<Booking> found = new ArrayList<>();
        for (Booking b : store.all()) if (b.room.equals(room)) found.add(b);
        found.sort(Comparator.comparingInt(b -> b.start));
        return found;
    }

    private Booking find(String id) {
        for (Booking b : store.all()) if (b.id.equals(id)) return b;
        return null;
    }

    private boolean clashes(Booking wanted) {
        for (Booking b : day(wanted.room)) {
            if (!b.id.equals(wanted.id) && b.start < wanted.end && wanted.start < b.end) return true;
        }
        return false;
    }
}

class BookingScreen {
    private final BookingDesk desk;
    private final Output output;

    BookingScreen(BookingDesk desk, Output output) {
        this.desk = desk;
        this.output = output;
    }

    void book(String id, String room, int start, int end) { output.line(id + " " + desk.book(id, room, start, end)); }

    void move(String id, int start, int end) { output.line(id + " " + desk.move(id, start, end)); }

    void cancel(String id) { output.line(id + " " + desk.cancel(id)); }

    void day(String room) {
        List<Booking> bookings = desk.day(room);
        for (Booking b : bookings) output.line(room + " " + b.start + "-" + b.end + " " + b.id);
        if (bookings.isEmpty()) output.line(room + " free");
    }
}

// ---- The program around your classes. ----
class RowStore implements BookingStore {
    private final List<String> rows = new ArrayList<>();

    public void add(Booking b) { rows.add(0, b.id + " " + b.room + " " + b.start + " " + b.end); }

    public void remove(String id) { rows.removeIf(row -> row.startsWith(id + " ")); }

    public List<Booking> all() {
        List<Booking> made = new ArrayList<>();
        for (String row : rows) {
            String[] p = row.split(" ");
            made.add(new Booking(p[0], p[1], Integer.parseInt(p[2]), Integer.parseInt(p[3])));
        }
        return made;
    }
}

class NumberedOutput implements Output {
    private final StringBuilder out;
    private int lines = 0;

    NumberedOutput(StringBuilder out) { this.out = out; }

    public void line(String text) { out.append(++lines).append(' ').append(text).append('\n'); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Output output = new NumberedOutput(out);
        BookingStore memory = new MemoryStore(), rows = new RowStore(), store = memory;
        BookingScreen screen = new BookingScreen(new BookingDesk(store), output);
        BookingDesk phone = new BookingDesk(store);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "use" -> {
                    store = in.next().equals("memory") ? memory : rows;
                    screen = new BookingScreen(new BookingDesk(store), output);
                    phone = new BookingDesk(store);
                }
                case "book" -> screen.book(in.next(), in.next(), in.nextInt(), in.nextInt());
                case "move" -> screen.move(in.next(), in.nextInt(), in.nextInt());
                case "cancel" -> screen.cancel(in.next());
                case "day" -> screen.day(in.next());
                case "phone" -> {
                    String word = phone.book(in.next(), in.next(), in.nextInt(), in.nextInt());
                    out.append("phone ").append(word).append('\n');
                }
                default -> {
                    List<Booking> got = store.all();
                    List<String> ids = new ArrayList<>();
                    for (Booking b : got) ids.add(b.id);
                    Collections.sort(ids);
                    out.append("raw ").append(ids.isEmpty() ? "-" : String.join(" ", ids)).append('\n');
                    got.clear();
                }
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

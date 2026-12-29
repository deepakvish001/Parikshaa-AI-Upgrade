import java.io.*;
import java.util.*;

interface Repeat {
    List<Integer> days(int first);
}

class Once implements Repeat {
    public List<Integer> days(int first) { return List.of(first); }
}

class Every implements Repeat {
    private final int gap, times;

    Every(int gap, int times) {
        this.gap = gap;
        this.times = times;
    }

    public List<Integer> days(int first) {
        List<Integer> days = new ArrayList<>();
        for (int i = 0; i < times; i++) days.add(first + i * gap);
        return days;
    }
}

class Entry {
    final int start, end, number;

    Entry(int start, int end, int number) {
        this.start = start;
        this.end = end;
        this.number = number;
    }
}

class Room {
    private final Map<Integer, List<Entry>> calendar = new HashMap<>();

    List<Entry> entries(int day) { return calendar.getOrDefault(day, List.of()); }

    boolean isFree(int day, int start, int end) {
        for (Entry e : entries(day)) if (start < e.end && e.start < end) return false;
        return true;
    }

    void put(int day, Entry entry) {
        List<Entry> list = calendar.computeIfAbsent(day, d -> new ArrayList<>());
        list.add(entry);
        list.sort(Comparator.comparingInt(e -> e.start));
    }

    void drop(int day, int number) { calendar.get(day).removeIf(e -> e.number == number); }
}

class Booking {
    final Room room;
    final Set<Integer> days;

    Booking(Room room, List<Integer> days) {
        this.room = room;
        this.days = new HashSet<>(days);
    }
}

class RoomBooker {
    private final Map<String, Room> rooms = new LinkedHashMap<>();
    private final Map<Integer, Booking> bookings = new HashMap<>();

    boolean addRoom(String room) { return rooms.putIfAbsent(room, new Room()) == null; }

    int book(String room, Repeat repeat, int first, int start, int end) {
        Room place = rooms.get(room);
        if (place == null) return 0;
        List<Integer> days = repeat.days(first);
        for (int day : days) if (!place.isFree(day, start, end)) return 0;
        int number = bookings.size() + 1;
        for (int day : days) place.put(day, new Entry(start, end, number));
        bookings.put(number, new Booking(place, days));
        return number;
    }

    boolean skipDay(int number, int day) {
        Booking booking = bookings.get(number);
        if (booking == null || !booking.days.remove(day)) return false;
        booking.room.drop(day, number);
        return true;
    }

    int cancel(int number) {
        Booking booking = bookings.get(number);
        if (booking == null) return 0;
        for (int day : booking.days) booking.room.drop(day, number);
        int gone = booking.days.size();
        booking.days.clear();
        return gone;
    }

    List<String> busy(String room, int day) {
        List<String> texts = new ArrayList<>();
        if (!rooms.containsKey(room)) return texts;
        for (Entry e : rooms.get(room).entries(day)) texts.add(e.start + "-" + e.end + "#" + e.number);
        return texts;
    }

    List<String> free(int day, int start, int end) {
        List<String> names = new ArrayList<>();
        rooms.forEach((name, room) -> { if (room.isFree(day, start, end)) names.add(name); });
        return names;
    }
}

// ---- The program around your classes. ----
class Rota implements Repeat {
    final List<Integer> offsets = new ArrayList<>(), list = new ArrayList<>();

    public List<Integer> days(int first) {
        list.clear();
        for (int d : offsets) list.add(first + d);
        return list;
    }
}

public class Main {
    static String show(boolean b) { return b ? "yes" : "no"; }

    static String show(List<String> list) { return list.isEmpty() ? "-" : String.join(" ", list); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        RoomBooker desk = new RoomBooker();
        Rota rota = new Rota();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "room" -> out.append(show(desk.addRoom(in.next())));
                case "skip" -> out.append(show(desk.skipDay(in.nextInt(), in.nextInt())));
                case "cancel" -> out.append(desk.cancel(in.nextInt()));
                case "busy" -> out.append(show(desk.busy(in.next(), in.nextInt())));
                case "free" -> out.append(show(desk.free(in.nextInt(), in.nextInt(), in.nextInt())));
                default -> {
                    String room = in.next();
                    int first = in.nextInt(), start = in.nextInt(), end = in.nextInt();
                    Repeat repeat = rota;
                    if (name.equals("once")) repeat = new Once();
                    else if (name.equals("every")) repeat = new Every(in.nextInt(), in.nextInt());
                    else {
                        rota.offsets.clear();
                        for (int k = in.nextInt(); k > 0; k--) rota.offsets.add(in.nextInt());
                    }
                    out.append(desk.book(room, repeat, first, start, end));
                }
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

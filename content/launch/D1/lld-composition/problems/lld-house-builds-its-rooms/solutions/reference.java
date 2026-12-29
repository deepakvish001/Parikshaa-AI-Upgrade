import java.io.*;
import java.util.*;

class Room {
    final String name;
    private final long length;
    private long width;
    private boolean standing = true;

    Room(String name, long length, long width) {
        this.name = name;
        this.length = length;
        this.width = width;
    }

    long area() { return length * width; }

    void widen(long metres) { width += metres; }

    void pullDown() { standing = false; }

    boolean isStanding() { return standing; }
}

class House {
    private final List<Room> rooms = new ArrayList<>();

    boolean addRoom(String name, long length, long width) {
        if (room(name) != null) return false;
        rooms.add(new Room(name, length, width));
        return true;
    }

    Room room(String name) {
        for (Room r : rooms) if (r.name.equals(name)) return r;
        return null;
    }

    long area() {
        long sum = 0;
        for (Room r : rooms) sum += r.area();
        return sum;
    }

    boolean removeRoom(String name) {
        Room r = room(name);
        if (r == null) return false;
        r.pullDown();
        rooms.remove(r);
        return true;
    }

    void pullDown() {
        for (Room r : rooms) r.pullDown();
        rooms.clear();
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        House first = new House(), second = new House();
        Room held = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("look")) {
                out.append(held == null ? "nowhere" : held.isStanding() ? "standing" : "gone").append('\n');
                continue;
            }
            House h = in.next().equals("a") ? first : second;
            switch (name) {
                case "add" -> out.append(h.addRoom(in.next(), in.nextLong(), in.nextLong()) ? "yes\n" : "no\n");
                case "remove" -> out.append(h.removeRoom(in.next()) ? "yes\n" : "no\n");
                case "area" -> out.append(h.area()).append('\n');
                case "down" -> h.pullDown();
                default -> {
                    Room room = h.room(in.next());
                    long metres = name.equals("widen") ? in.nextLong() : 0;
                    if (room == null) {
                        out.append("none\n");
                    } else {
                        if (name.equals("widen")) room.widen(metres);
                        else held = room;
                        out.append(room.area()).append('\n');
                    }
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

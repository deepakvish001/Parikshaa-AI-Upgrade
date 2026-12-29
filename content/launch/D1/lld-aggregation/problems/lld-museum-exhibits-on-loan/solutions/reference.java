import java.io.*;
import java.util.*;

interface Exhibit {
    String name();

    long value();
}

class Loan {
    final Exhibit exhibit;
    final int lastDay;

    Loan(Exhibit exhibit, int lastDay) {
        this.exhibit = exhibit;
        this.lastDay = lastDay;
    }
}

class Room {
    private final int places;
    private final List<Loan> loans = new ArrayList<>();

    Room(int places) { this.places = places; }

    boolean isFull() { return loans.size() == places; }

    void takeIn(Loan loan) { loans.add(loan); }

    void remove(Loan loan) { loans.remove(loan); }

    Loan find(String name) {
        for (Loan loan : loans) if (loan.exhibit.name().equals(name)) return loan;
        return null;
    }

    long value() {
        long sum = 0;
        for (Loan loan : loans) sum += loan.exhibit.value();
        return sum;
    }

    List<Exhibit> giveBackUntil(int day) {
        List<Exhibit> back = new ArrayList<>();
        for (Loan loan : loans) if (loan.lastDay <= day) back.add(loan.exhibit);
        loans.removeIf(loan -> loan.lastDay <= day);
        return back;
    }
}

class Museum {
    private final Map<String, Room> rooms = new LinkedHashMap<>();

    boolean openRoom(String name, int places) { return rooms.putIfAbsent(name, new Room(places)) == null; }

    private Room roomWith(String exhibitName) {
        for (Room room : rooms.values()) if (room.find(exhibitName) != null) return room;
        return null;
    }

    boolean show(Exhibit exhibit, String room, int lastDay) {
        Room target = rooms.get(room);
        if (target == null || target.isFull() || roomWith(exhibit.name()) != null) return false;
        target.takeIn(new Loan(exhibit, lastDay));
        return true;
    }

    boolean move(String exhibitName, String room) {
        Room old = roomWith(exhibitName), target = rooms.get(room);
        if (old == null || target == null || target == old || target.isFull()) return false;
        Loan loan = old.find(exhibitName);
        old.remove(loan);
        target.takeIn(loan);
        return true;
    }

    long value(String room) { return rooms.containsKey(room) ? rooms.get(room).value() : 0; }

    List<Exhibit> endDay(int day) {
        List<Exhibit> back = new ArrayList<>();
        for (Room room : rooms.values()) back.addAll(room.giveBackUntil(day));
        return back;
    }

    List<Exhibit> closeRoom(String name) {
        Room room = rooms.remove(name);
        return room == null ? new ArrayList<>() : room.giveBackUntil(Integer.MAX_VALUE);
    }
}

// ---- The program around your class. ----
class Piece implements Exhibit {
    private final String name;
    long price;

    Piece(String name, long price) {
        this.name = name;
        this.price = price;
    }

    public String name() { return name; }

    public long value() { return price; }
}

public class Main {
    private static final Map<String, Piece> pieces = new HashMap<>();

    private static String home(List<Exhibit> back) {
        List<String> names = new ArrayList<>();
        for (Exhibit e : back) names.add(pieces.get(e.name()) == e ? e.name() : "copy");
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    private static String yes(boolean answer) { return answer ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Museum museum = new Museum();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next(), line = null;
            Piece piece = pieces.get(a);
            switch (name) {
                case "piece" -> {
                    long price = in.nextLong();
                    if (piece != null) line = "taken";
                    else pieces.put(a, new Piece(a, price));
                }
                case "price" -> {
                    long price = in.nextLong();
                    if (piece == null) line = "unknown";
                    else piece.price = price;
                }
                case "open" -> line = yes(museum.openRoom(a, in.nextInt()));
                case "show" -> {
                    String room = in.next();
                    int last = in.nextInt();
                    line = piece == null ? "unknown" : yes(museum.show(piece, room, last));
                }
                case "move" -> line = yes(museum.move(a, in.next()));
                case "value" -> line = Long.toString(museum.value(a));
                case "day" -> line = home(museum.endDay(Integer.parseInt(a)));
                default -> line = home(museum.closeRoom(a));
            }
            if (line != null) out.append(line).append('\n');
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

import java.io.*;
import java.util.*;

class RoomPlan {
    private final int perFloor;

    RoomPlan(int perFloor) { this.perFloor = perFloor; }

    private int floor(int room) { return (room - 1) / perFloor; }

    String label(int room) { return floor(room) + "-" + ((room - 1) % perFloor + 1); }

    boolean sameFloor(int a, int b) { return floor(a) == floor(b); }
}

class MessPlan {
    private final int rate, rebate, least;

    MessPlan(int rate, int rebate, int least) {
        this.rate = rate;
        this.rebate = rebate;
        this.least = least;
    }

    int bill(int days, int absent) {
        int less = absent >= least ? absent * rebate : 0;
        return days * rate - less;
    }
}

class LateFine {
    private final int perDay, cap;

    LateFine(int perDay, int cap) {
        this.perDay = perDay;
        this.cap = cap;
    }

    int fine(int days) { return Math.min(cap, days * perDay); }
}

// ---- The program around your classes. ----
class Hostel {
    final RoomPlan rooms;
    final MessPlan mess;
    final LateFine late;

    Hostel(In in) throws IOException {
        rooms = new RoomPlan(in.nextInt());
        mess = new MessPlan(in.nextInt(), in.nextInt(), in.nextInt());
        late = new LateFine(in.nextInt(), in.nextInt());
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Hostel> hostels = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String kind = in.next(), name = in.next();
            if (kind.equals("hostel")) {
                hostels.put(name, new Hostel(in));
                continue;
            }
            Hostel h = hostels.get(name);
            switch (kind) {
                case "room" -> out.append(h.rooms.label(in.nextInt()));
                case "floor" -> out.append(h.rooms.sameFloor(in.nextInt(), in.nextInt()) ? "yes" : "no");
                case "mess" -> out.append(h.mess.bill(in.nextInt(), in.nextInt()));
                default -> out.append(h.late.fine(in.nextInt()));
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

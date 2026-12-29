import java.io.*;
import java.util.*;

class HostelUtils {
    static final int ROOMS_PER_FLOOR = 10, MESS_RATE = 90, MESS_REBATE = 40;
    static final int LEAST_ABSENT = 5, FINE_PER_DAY = 2, FINE_CAP = 100;
    static String roomLabel(int room) {
        int floor = (room - 1) / ROOMS_PER_FLOOR;
        return floor + "-" + ((room - 1) % ROOMS_PER_FLOOR + 1);
    }

    static boolean sameFloor(int a, int b) {
        return (a - 1) / ROOMS_PER_FLOOR == (b - 1) / ROOMS_PER_FLOOR;
    }

    static int messBill(int days, int absent) {
        int less = absent >= LEAST_ABSENT ? absent * MESS_REBATE : 0;
        return days * MESS_RATE - less;
    }

    static int lateFine(int days) { return Math.min(FINE_CAP, days * FINE_PER_DAY); }
}

// TODO: move each function to the class it belongs to, with that hostel's own numbers
class RoomPlan {
    RoomPlan(int perFloor) {}
    String label(int room) { return HostelUtils.roomLabel(room); }
    boolean sameFloor(int a, int b) { return HostelUtils.sameFloor(a, b); }
}

class MessPlan {
    MessPlan(int rate, int rebate, int least) {}
    int bill(int days, int absent) { return HostelUtils.messBill(days, absent); }
}

class LateFine {
    LateFine(int perDay, int cap) {}
    int fine(int days) { return HostelUtils.lateFine(days); }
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

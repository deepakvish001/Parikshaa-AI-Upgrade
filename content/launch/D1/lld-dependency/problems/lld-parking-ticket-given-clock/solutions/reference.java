import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

class ParkingTicket {
    private final Clock clock;
    private final int entered;
    private int paid = 0;
    private int paidAt = -1;
    private boolean out = false;

    ParkingTicket(Clock clock) {
        this.clock = clock;
        this.entered = clock.now();
    }

    int fee() { return due(clock.now()); }

    int pay() {
        int now = clock.now();
        int due = due(now);
        if (due > 0) {
            paid += due;
            paidAt = now;
        }
        return due;
    }

    boolean leave() {
        if (out || fee() > 0) return false;
        out = true;
        return true;
    }

    private int due(int now) {
        if (out || (paidAt >= 0 && now - paidAt <= 10)) return 0;
        return price(now - entered) - paid;
    }

    private int price(int minutes) {
        if (minutes <= 15) return 0;
        return minutes / 1440 * 150 + Math.min(150, (minutes % 1440 + 59) / 60 * 20);
    }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    int time = 0;

    public int now() { return time; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, HandClock> clocks = Map.of("gate", new HandClock(), "tower", new HandClock());
        List<ParkingTicket> tickets = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "tick" -> clocks.get(in.next()).time += in.nextInt();
                case "enter" -> tickets.add(new ParkingTicket(clocks.get(in.next())));
                case "fee" -> out.append(tickets.get(in.nextInt() - 1).fee()).append('\n');
                case "pay" -> out.append(tickets.get(in.nextInt() - 1).pay()).append('\n');
                default -> out.append(tickets.get(in.nextInt() - 1).leave() ? "yes\n" : "no\n");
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

import java.io.*;
import java.util.*;

class Ride {
    final int km, minutes, hour;
    final String area;

    Ride(int km, int minutes, int hour, String area) {
        this.km = km;
        this.minutes = minutes;
        this.hour = hour;
        this.area = area;
    }
}

interface Fare {
    long price(Ride ride);
}

interface Condition {
    boolean matches(Ride ride);
}

class PerKm implements Fare {
    PerKm(long base, long perKm) {} // TODO

    public long price(Ride ride) { return 0; }
}

class PerMinute implements Fare {
    PerMinute(long perMinute, long least) {}

    public long price(Ride ride) { return 0; }
}

class Surge implements Fare {
    Surge(Fare fare, long percent) {}

    public long price(Ride ride) { return 0; }
}

class Capped implements Fare {
    Capped(Fare fare, long most) {}

    public long price(Ride ride) { return 0; }
}

class HoursBetween implements Condition {
    HoursBetween(int start, int end) {}

    public boolean matches(Ride ride) { return false; }
}

class LongerThan implements Condition {
    LongerThan(int km) {}

    public boolean matches(Ride ride) { return false; }
}

class FareDesk {
    FareDesk(Fare usual) {}

    void addRule(String name, Condition condition, Fare fare) {}

    boolean dropRule(String name) { return false; }

    boolean capRule(String name, long most) { return false; }

    String charge(Ride ride) { return ""; }
}

// ---- The program around your classes. ----
class RoundUp implements Fare {
    private final Fare fare;
    private final long step;

    RoundUp(Fare fare, long step) {
        this.fare = fare;
        this.step = step;
    }

    public long price(Ride ride) { return (fare.price(ride) + step - 1) / step * step; }
}

class InArea implements Condition {
    private final String area;

    InArea(String area) { this.area = area; }

    public boolean matches(Ride ride) { return ride.area.equals(area); }
}

public class Main {
    static Fare readFare(In in, Map<String, Fare> shelf) throws IOException {
        return switch (in.next()) {
            case "km" -> new PerKm(in.nextLong(), in.nextLong());
            case "minute" -> new PerMinute(in.nextLong(), in.nextLong());
            case "surge" -> new Surge(shelf.get(in.next()), in.nextLong());
            case "cap" -> new Capped(shelf.get(in.next()), in.nextLong());
            default -> new RoundUp(shelf.get(in.next()), in.nextLong());
        };
    }

    static Condition readCondition(In in) throws IOException {
        return switch (in.next()) {
            case "hours" -> new HoursBetween(in.nextInt(), in.nextInt());
            case "longer" -> new LongerThan(in.nextInt());
            default -> new InArea(in.next());
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Fare> shelf = new HashMap<>();
        FareDesk desk = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "fare" -> {
                    String name = in.next();
                    shelf.put(name, readFare(in, shelf));
                }
                case "desk" -> desk = new FareDesk(shelf.get(in.next()));
                case "rule" -> {
                    String name = in.next();
                    Fare fare = shelf.get(in.next());
                    desk.addRule(name, readCondition(in), fare);
                }
                case "drop" -> out.append(desk.dropRule(in.next()) ? "dropped\n" : "unknown\n");
                case "cap" -> out.append(desk.capRule(in.next(), in.nextLong()) ? "capped\n" : "unknown\n");
                default -> {
                    Ride ride = new Ride(in.nextInt(), in.nextInt(), in.nextInt(), in.next());
                    out.append(desk.charge(ride)).append('\n');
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

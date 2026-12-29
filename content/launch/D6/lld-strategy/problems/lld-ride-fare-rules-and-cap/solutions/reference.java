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
    private final long base, perKm;

    PerKm(long base, long perKm) {
        this.base = base;
        this.perKm = perKm;
    }

    public long price(Ride ride) { return base + ride.km * perKm; }
}

class PerMinute implements Fare {
    private final long perMinute, least;

    PerMinute(long perMinute, long least) {
        this.perMinute = perMinute;
        this.least = least;
    }

    public long price(Ride ride) { return Math.max(least, ride.minutes * perMinute); }
}

class Surge implements Fare {
    private final Fare fare;
    private final long percent;

    Surge(Fare fare, long percent) {
        this.fare = fare;
        this.percent = percent;
    }

    public long price(Ride ride) {
        long inner = fare.price(ride);
        return inner + inner * percent / 100;
    }
}

class Capped implements Fare {
    private final Fare fare;
    private final long most;

    Capped(Fare fare, long most) {
        this.fare = fare;
        this.most = most;
    }

    public long price(Ride ride) { return Math.min(most, fare.price(ride)); }
}

class HoursBetween implements Condition {
    private final int start, end;

    HoursBetween(int start, int end) {
        this.start = start;
        this.end = end;
    }

    public boolean matches(Ride ride) {
        if (start < end) return start <= ride.hour && ride.hour < end;
        return ride.hour >= start || ride.hour < end;
    }
}

class LongerThan implements Condition {
    private final int km;

    LongerThan(int km) { this.km = km; }

    public boolean matches(Ride ride) { return ride.km > km; }
}

class FareDesk {
    private static class Rule {
        final Condition condition;
        final Fare fare;

        Rule(Condition condition, Fare fare) {
            this.condition = condition;
            this.fare = fare;
        }
    }

    private final Fare usual;
    private final Map<String, Rule> rules = new LinkedHashMap<>();

    FareDesk(Fare usual) { this.usual = usual; }

    void addRule(String name, Condition condition, Fare fare) { rules.put(name, new Rule(condition, fare)); }

    boolean dropRule(String name) { return rules.remove(name) != null; }

    boolean capRule(String name, long most) {
        Rule rule = rules.get(name);
        if (rule == null) return false;
        rules.put(name, new Rule(rule.condition, new Capped(rule.fare, most)));
        return true;
    }

    String charge(Ride ride) {
        for (Map.Entry<String, Rule> entry : rules.entrySet()) {
            Rule rule = entry.getValue();
            if (rule.condition.matches(ride)) return entry.getKey() + " " + rule.fare.price(ride);
        }
        return "usual " + usual.price(ride);
    }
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

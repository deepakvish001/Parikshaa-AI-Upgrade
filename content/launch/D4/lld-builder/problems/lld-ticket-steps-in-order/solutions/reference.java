import java.io.*;
import java.util.*;

class Ticket {
    private final String trip;
    private final List<String> passengers;

    Ticket(String from, String to, int day, String seat, String meal, List<String> passengers) {
        this.trip = from + " " + to + " day " + day + " seat " + seat + " meal " + meal;
        this.passengers = new ArrayList<>(passengers);
    }

    String show() { return trip + " for " + (passengers.isEmpty() ? "-" : String.join(" ", passengers)); }
}

class FromStep {
    ToStep leaveFrom(String city) { return new ToStep(city); }
}

class ToStep {
    private final String from;

    ToStep(String from) { this.from = from; }

    DateStep goTo(String city) {
        if (city.equals(from)) throw new IllegalArgumentException("the trip must end in another city");
        return new DateStep(from, city);
    }
}

class DateStep {
    private final String from, to;

    DateStep(String from, String to) {
        this.from = from;
        this.to = to;
    }

    OptionStep onDay(int day) { return new OptionStep(from, to, day, "sleeper", "none", List.of()); }
}

class OptionStep {
    private final String from, to, seat, meal;
    private final int day;
    private final List<String> passengers;

    OptionStep(String from, String to, int day, String seat, String meal, List<String> passengers) {
        this.from = from;
        this.to = to;
        this.day = day;
        this.seat = seat;
        this.meal = meal;
        this.passengers = passengers;
    }

    OptionStep seat(String kind) { return new OptionStep(from, to, day, kind, meal, passengers); }

    OptionStep meal(String kind) { return new OptionStep(from, to, day, seat, kind, passengers); }

    OptionStep passenger(String name) {
        List<String> more = new ArrayList<>(passengers);
        more.add(name);
        return new OptionStep(from, to, day, seat, meal, more);
    }

    Ticket build() { return new Ticket(from, to, day, seat, meal, passengers); }
}

// ---- The program around your classes. ----
public class Main {
    /** The next step, or null when this step does not have the method. */
    static Object next(Object step, String name, String word) {
        if (step instanceof FromStep s && name.equals("leave")) return s.leaveFrom(word);
        if (step instanceof ToStep s && name.equals("go")) return s.goTo(word);
        if (step instanceof DateStep s && name.equals("day")) return s.onDay(Integer.parseInt(word));
        if (step instanceof OptionStep s) {
            if (name.equals("seat")) return s.seat(word);
            if (name.equals("meal")) return s.meal(word);
            if (name.equals("passenger")) return s.passenger(word);
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Object> steps = new HashMap<>();
        for (String s : "a b c d e f".split(" ")) steps.put(s, new FromStep());
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), s = in.next();
            if (name.equals("start")) {
                steps.put(s, new FromStep());
            } else if (name.equals("ticket")) {
                out.append(steps.get(s) instanceof OptionStep o ? o.build().show() : "not-now").append('\n');
            } else {
                String t = in.next(), word = in.next();
                try {
                    Object made = next(steps.get(s), name, word);
                    if (made == null) out.append("not-now\n");
                    else steps.put(t, made);
                } catch (IllegalArgumentException e) {
                    out.append("refused\n");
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

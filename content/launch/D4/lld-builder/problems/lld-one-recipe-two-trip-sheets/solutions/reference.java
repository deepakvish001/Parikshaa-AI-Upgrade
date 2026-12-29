import java.io.*;
import java.util.*;

class Stop {
    final String city;
    final int km, nights;

    Stop(String city, int km, int nights) {
        this.city = city;
        this.km = km;
        this.nights = nights;
    }
}

interface TripBuilder {
    void travel(String from, String to, int km);

    void stay(String city, int nights);

    void meal(String place);
}

class TripDirector {
    private static final int LONG_RIDE = 300;
    private final String home;

    TripDirector(String home) { this.home = home; }

    void plan(List<Stop> stops, int backKm, TripBuilder builder) {
        if (stops.isEmpty()) return;
        String here = home;
        for (Stop stop : stops) {
            ride(here, stop.city, stop.km, builder);
            if (stop.nights > 0) builder.stay(stop.city, stop.nights);
            else builder.meal(stop.city);
            here = stop.city;
        }
        ride(here, home, backKm, builder);
    }

    private void ride(String from, String to, int km, TripBuilder builder) {
        builder.travel(from, to, km);
        if (km > LONG_RIDE) builder.meal("highway");
    }
}

class TextPlanBuilder implements TripBuilder {
    private final List<String> lines = new ArrayList<>();
    private int day = 1;

    public void travel(String from, String to, int km) {
        lines.add("day " + day + " ride " + from + " " + to + " " + km);
    }

    public void stay(String city, int nights) {
        lines.add("day " + day + " stay " + city + " " + nights);
        day += nights;
    }

    public void meal(String place) { lines.add("day " + day + " meal " + place); }

    List<String> lines() { return new ArrayList<>(lines); }
}

class CostSheetBuilder implements TripBuilder {
    private final long perKm, perNight, perMeal;
    private long total = 0;

    CostSheetBuilder(long perKm, long perNight, long perMeal) {
        this.perKm = perKm;
        this.perNight = perNight;
        this.perMeal = perMeal;
    }

    public void travel(String from, String to, int km) { total += km * perKm; }

    public void stay(String city, int nights) {
        int paid = nights >= 3 ? nights - 1 : nights;
        total += paid * perNight;
    }

    public void meal(String place) { total += perMeal; }

    long total() { return total; }
}

// ---- The program around your classes. ----
class CallNames implements TripBuilder {
    final List<String> names = new ArrayList<>();

    public void travel(String from, String to, int km) { names.add("travel"); }

    public void stay(String city, int nights) { names.add("stay"); }

    public void meal(String place) { names.add("meal"); }
}

class Both implements TripBuilder {
    private final List<TripBuilder> all;

    Both(TripBuilder first, TripBuilder second) { all = List.of(first, second); }

    public void travel(String from, String to, int km) { for (TripBuilder b : all) b.travel(from, to, km); }

    public void stay(String city, int nights) { for (TripBuilder b : all) b.stay(city, nights); }

    public void meal(String place) { for (TripBuilder b : all) b.meal(place); }
}

public class Main {
    static String show(List<String> a, String between) { return a.isEmpty() ? "-" : String.join(between, a); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        TripDirector director = new TripDirector("pune");
        List<Stop> stops = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("home")) { director = new TripDirector(in.next()); continue; }
            if (name.equals("stop")) { stops.add(new Stop(in.next(), in.nextInt(), in.nextInt())); continue; }
            if (name.equals("clear")) { stops.clear(); continue; }
            int back = in.nextInt();
            TextPlanBuilder text = new TextPlanBuilder();
            if (name.equals("calls")) {
                CallNames calls = new CallNames();
                director.plan(stops, back, calls);
                out.append(show(calls.names, " "));
            } else if (name.equals("cost") || name.equals("both")) {
                CostSheetBuilder cost = new CostSheetBuilder(in.nextLong(), in.nextLong(), in.nextLong());
                director.plan(stops, back, name.equals("cost") ? cost : new Both(text, cost));
                if (name.equals("both")) out.append(text.lines().size()).append(' ');
                out.append(cost.total());
            } else {
                director.plan(stops, back, text);
                if (name.equals("twice")) {
                    text.lines().add("scribble");
                    director.plan(stops, back, text);
                }
                out.append(show(text.lines(), "\n"));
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

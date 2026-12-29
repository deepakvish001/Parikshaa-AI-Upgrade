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
    TripDirector(String home) {} // TODO

    void plan(List<Stop> stops, int backKm, TripBuilder builder) {}
}

class TextPlanBuilder implements TripBuilder {
    public void travel(String from, String to, int km) {}

    public void stay(String city, int nights) {}

    public void meal(String place) {}

    List<String> lines() { return new ArrayList<>(); }
}

class CostSheetBuilder implements TripBuilder {
    CostSheetBuilder(long perKm, long perNight, long perMeal) {}

    public void travel(String from, String to, int km) {}

    public void stay(String city, int nights) {}

    public void meal(String place) {}

    long total() { return 0; }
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

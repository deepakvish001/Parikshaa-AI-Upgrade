import java.io.*;
import java.util.*;

class Route {
    final String name;
    final int minutes, rupees, changes;

    Route(String name, int minutes, int rupees, int changes) {
        this.name = name;
        this.minutes = minutes;
        this.rupees = rupees;
        this.changes = changes;
    }
}

interface RouteChoice {
    Route pick(List<Route> routes);
}

class Fastest implements RouteChoice {
    public Route pick(List<Route> routes) { return null; } // TODO
}

class Cheapest implements RouteChoice {
    public Route pick(List<Route> routes) { return null; }
}

class FewestChanges implements RouteChoice {
    public Route pick(List<Route> routes) { return null; }
}

class Planner {
    Planner(RouteChoice choice) {}

    boolean addRoute(Route route) { return false; }

    boolean closeRoute(String name) { return false; }

    void setChoice(RouteChoice choice) {}

    String best() { return ""; }
}

// ---- The program around your classes. ----
class Within implements RouteChoice {
    private final int limit;

    Within(int limit) { this.limit = limit; }

    public Route pick(List<Route> routes) {
        Route best = routes.get(0);
        routes.removeIf(r -> r.rupees > limit);
        if (!routes.isEmpty()) best = routes.get(0);
        for (Route r : routes) if (r.minutes < best.minutes) best = r;
        return best;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Planner planner = new Planner(new Fastest());
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "add" -> {
                    Route route = new Route(in.next(), in.nextInt(), in.nextInt(), in.nextInt());
                    out.append(planner.addRoute(route) ? "added\n" : "taken\n");
                }
                case "close" -> out.append(planner.closeRoute(in.next()) ? "closed\n" : "unknown\n");
                case "fastest" -> planner.setChoice(new Fastest());
                case "cheapest" -> planner.setChoice(new Cheapest());
                case "fewest" -> planner.setChoice(new FewestChanges());
                case "within" -> planner.setChoice(new Within(in.nextInt()));
                default -> out.append(planner.best()).append('\n');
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

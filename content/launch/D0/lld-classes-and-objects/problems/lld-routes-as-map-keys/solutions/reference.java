import java.io.*;
import java.util.*;

class Route {
    private final List<String> stops;

    Route(List<String> stops) { this.stops = List.copyOf(stops); }

    List<String> stops() { return new ArrayList<>(stops); }

    Route withStop(String stop) {
        List<String> longer = stops();
        longer.add(stop);
        return new Route(longer);
    }

    Route reversed() {
        List<String> turned = stops();
        Collections.reverse(turned);
        return new Route(turned);
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof Route && stops.equals(((Route) other).stops);
    }

    @Override
    public int hashCode() { return stops.hashCode(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Route> routes = new HashMap<>();
        Map<Route, Integer> fares = new HashMap<>();
        List<String> buffer = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "make" -> {
                    String id = in.next();
                    buffer.clear();
                    for (int k = in.nextInt(); k > 0; k--) buffer.add(in.next());
                    routes.put(id, new Route(buffer));
                }
                case "extend" -> routes.put(in.next(), routes.get(in.next()).withStop(in.next()));
                case "back" -> routes.put(in.next(), routes.get(in.next()).reversed());
                case "stops" -> {
                    List<String> stops = routes.get(in.next()).stops();
                    out.append(String.join(" ", stops)).append('\n');
                    stops.clear();
                }
                case "same" -> out.append(routes.get(in.next()).equals(routes.get(in.next())) ? "yes\n" : "no\n");
                case "fare" -> fares.put(routes.get(in.next()), in.nextInt());
                case "ask" -> {
                    Integer amount = fares.get(routes.get(in.next()));
                    out.append(amount == null ? "none" : "" + amount).append('\n');
                }
                default -> out.append(fares.size()).append('\n');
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

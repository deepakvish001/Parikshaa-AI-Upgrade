import java.io.*;
import java.util.*;

interface Ticket {
    boolean validOn(Line line);
}

class Station {
    private final String name;
    private final List<Line> lines = new ArrayList<>();

    Station(String name) { this.name = name; }

    String name() { return name; }

    List<Line> lines() { return new ArrayList<>(lines); }

    // only for Line
    void join(Line line) { lines.add(line); }

    void quit(Line line) { lines.remove(line); }
}

class Line {
    private final String name;
    private final List<Station> stations = new ArrayList<>();

    Line(String name) { this.name = name; }

    String name() { return name; }

    boolean addStation(Station station) {
        if (stations.contains(station)) return false;
        stations.add(station);
        station.join(this);
        return true;
    }

    boolean removeStation(Station station) {
        if (!stations.remove(station)) return false;
        station.quit(this);
        return true;
    }

    List<Station> stations() { return new ArrayList<>(stations); }
}

class Planner {
    /** One line of a trip, and the ride before it. */
    private static class Ride {
        final Line line;
        final Ride before;
        final int changes;

        Ride(Line line, Ride before) {
            this.line = line;
            this.before = before;
            this.changes = before == null ? 0 : before.changes + 1;
        }
    }

    List<Line> route(Station start, Station end, Ticket ticket) {
        LinkedList<Line> trip = new LinkedList<>();
        if (start == end) return trip;
        for (Ride ride : rides(start, ticket)) {
            if (!ride.line.stations().contains(end)) continue;
            for (Ride r = ride; r != null; r = r.before) trip.addFirst(r.line);
            break;
        }
        return trip;
    }

    List<Station> reach(Station start, int changes, Ticket ticket) {
        Set<Station> found = new HashSet<>();
        for (Ride ride : rides(start, ticket)) if (ride.changes <= changes) found.addAll(ride.line.stations());
        found.remove(start);
        List<Station> sorted = new ArrayList<>(found);
        sorted.sort(Comparator.comparing(Station::name));
        return sorted;
    }

    /** Every line that can be used, fewest changes first, then by the names on the way. */
    private List<Ride> rides(Station start, Ticket ticket) {
        List<Ride> rides = new ArrayList<>();
        Set<Line> seen = new HashSet<>();
        board(List.of(start), null, ticket, seen, rides);
        for (int i = 0; i < rides.size(); i++) board(rides.get(i).line.stations(), rides.get(i), ticket, seen, rides);
        return rides;
    }

    private void board(List<Station> stations, Ride before, Ticket ticket, Set<Line> seen, List<Ride> rides) {
        List<Line> fresh = new ArrayList<>();
        for (Station s : stations)
            for (Line line : s.lines()) if (!seen.contains(line) && ticket.validOn(line) && seen.add(line)) fresh.add(line);
        fresh.sort(Comparator.comparing(Line::name));
        for (Line line : fresh) rides.add(new Ride(line, before));
    }
}

// ---- The program around your classes. ----
class BanList implements Ticket {
    final Set<String> banned = new HashSet<>();

    public boolean validOn(Line line) { return !banned.contains(line.name()); }
}

class City {
    private final Map<String, Line> lines = new HashMap<>();
    private final Map<String, Station> stations = new HashMap<>();
    final BanList ticket = new BanList();

    Line line(String name) { return lines.computeIfAbsent(name, Line::new); }

    Station station(String name) { return stations.computeIfAbsent(name, Station::new); }
}

public class Main {
    static String rowOfLines(List<Line> list) {
        List<String> names = new ArrayList<>();
        for (Line x : list) names.add(x.name());
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    static String rowOfStations(List<Station> list) {
        List<String> names = new ArrayList<>();
        for (Station x : list) names.add(x.name());
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Planner planner = new Planner();
        Map<String, City> cities = new HashMap<>();
        City city = cities.computeIfAbsent("main", m -> new City());
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), a = in.next();
            switch (what) {
                case "map" -> city = cities.computeIfAbsent(a, m -> new City());
                case "ban" -> city.ticket.banned.add(a);
                case "allow" -> city.ticket.banned.remove(a);
                case "add" -> out.append(city.line(a).addStation(city.station(in.next())) ? "yes\n" : "no\n");
                case "remove" -> out.append(city.line(a).removeStation(city.station(in.next())) ? "yes\n" : "no\n");
                case "stations" -> out.append(rowOfStations(city.line(a).stations())).append('\n');
                case "lines" -> out.append(rowOfLines(city.station(a).lines())).append('\n');
                case "route" -> out.append(rowOfLines(planner.route(city.station(a), city.station(in.next()), city.ticket))).append('\n');
                default -> out.append(rowOfStations(planner.reach(city.station(a), in.nextInt(), city.ticket))).append('\n');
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

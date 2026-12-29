import java.io.*;
import java.util.*;

interface Ticket {
    boolean validOn(Line line);
}

class Station {
    Station(String name) {} // TODO

    String name() { return ""; }

    List<Line> lines() { return new ArrayList<>(); }
}

class Line {
    Line(String name) {}

    String name() { return ""; }

    boolean addStation(Station station) { return false; }

    boolean removeStation(Station station) { return false; }

    List<Station> stations() { return new ArrayList<>(); }
}

class Planner {
    List<Line> route(Station start, Station end, Ticket ticket) { return new ArrayList<>(); }

    List<Station> reach(Station start, int changes, Ticket ticket) { return new ArrayList<>(); }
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

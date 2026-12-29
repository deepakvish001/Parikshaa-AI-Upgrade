import java.io.*;
import java.util.*;

interface MatchRule {
    long score(long distance, long trips);
}

class Cab {
    final String name;
    int x, y, trips = 0;
    boolean free = true;

    Cab(String name, int x, int y) {
        this.name = name;
        standAt(x, y);
    }

    void standAt(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

class Trip {
    enum State { COMING, WAITING, RIDING, FINISHED, CANCELLED }

    final String rider;
    final int x, y;
    final List<Cab> gaveUp = new ArrayList<>();
    State state = State.COMING;
    Cab cab;
    private int since;

    Trip(String rider, int x, int y) {
        this.rider = rider;
        this.x = x;
        this.y = y;
    }

    int distance(int x, int y) { return Math.abs(this.x - x) + Math.abs(this.y - y); }

    boolean isOver() { return state == State.FINISHED || state == State.CANCELLED; }

    void take(Cab cab, int now) {
        this.cab = cab;
        since = now;
        state = State.COMING;
        cab.free = false;
    }

    void end(State last) {
        state = last;
        cab.free = true;
    }

    long cancelFee(int now) {
        if (state == State.WAITING) return 50;
        return now - since > 120 ? 30 : 0;
    }
}

class CabService {
    private final MatchRule rule;
    private final Map<String, Cab> cabs = new LinkedHashMap<>();
    private final List<Trip> trips = new ArrayList<>();
    private final Map<String, Long> owed = new HashMap<>();

    CabService(MatchRule rule) { this.rule = rule; }

    boolean addCab(String cab, int x, int y) { return cabs.putIfAbsent(cab, new Cab(cab, x, y)) == null; }

    int request(String rider, int x, int y, int now) {
        for (Trip t : trips) if (t.rider.equals(rider) && !t.isOver()) return 0;
        Trip trip = new Trip(rider, x, y);
        if (!findCab(trip, now)) return 0;
        trips.add(trip);
        return trips.size();
    }

    boolean arrive(int trip) {
        Trip found = in(trip, Trip.State.COMING);
        if (found == null) return false;
        found.state = Trip.State.WAITING;
        found.cab.standAt(found.x, found.y);
        return true;
    }

    boolean start(int trip) {
        Trip found = in(trip, Trip.State.WAITING);
        if (found == null) return false;
        found.state = Trip.State.RIDING;
        return true;
    }

    long finish(int trip, int x, int y) {
        Trip found = in(trip, Trip.State.RIDING);
        if (found == null) return -1;
        found.end(Trip.State.FINISHED);
        found.cab.standAt(x, y);
        found.cab.trips++;
        long fees = owes(found.rider);
        owed.remove(found.rider);
        return 40 + 12L * found.distance(x, y) + fees;
    }

    long cancel(int trip, int now) {
        Trip found = in(trip, Trip.State.COMING, Trip.State.WAITING);
        if (found == null) return -1;
        long fee = found.cancelFee(now);
        found.end(Trip.State.CANCELLED);
        owed.merge(found.rider, fee, Long::sum);
        return fee;
    }

    boolean giveUp(int trip, int now) {
        Trip found = in(trip, Trip.State.COMING, Trip.State.WAITING);
        if (found == null) return false;
        found.end(Trip.State.CANCELLED);
        found.gaveUp.add(found.cab);
        findCab(found, now);
        return true;
    }

    String show(int trip) {
        if (trip > trips.size()) return "unknown";
        Trip found = trips.get(trip - 1);
        return found.state.name().toLowerCase() + " " + found.cab.name;
    }

    long owes(String rider) { return owed.getOrDefault(rider, 0L); }

    private Trip in(int number, Trip.State... states) {
        Trip found = number > trips.size() ? null : trips.get(number - 1);
        return found != null && Arrays.asList(states).contains(found.state) ? found : null;
    }

    private boolean findCab(Trip trip, int now) {
        Cab best = null;
        long low = 0;
        for (Cab cab : cabs.values()) {
            if (!cab.free || trip.gaveUp.contains(cab)) continue;
            long score = rule.score(trip.distance(cab.x, cab.y), cab.trips);
            if (best == null || score < low) {
                best = cab;
                low = score;
            }
        }
        if (best != null) trip.take(best, now);
        return best != null;
    }
}

// ---- The program around your classes. ----
class Near implements MatchRule {
    public long score(long distance, long trips) { return distance; }
}

class Fair implements MatchRule {
    private final int k;

    Fair(int k) { this.k = k; }

    public long score(long distance, long trips) { return distance + k * trips; }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<CabService> services = new ArrayList<>();
        CabService service = new CabService(new Near());
        services.add(service);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("near") || name.equals("fair")) {
                service = new CabService(name.equals("near") ? new Near() : new Fair(in.nextInt()));
                services.add(service);
                continue;
            }
            if (name.equals("use")) {
                service = services.get(in.nextInt() - 1);
                continue;
            }
            switch (name) {
                case "cab" -> out.append(word(service.addCab(in.next(), in.nextInt(), in.nextInt())));
                case "request" -> out.append(service.request(in.next(), in.nextInt(), in.nextInt(), in.nextInt()));
                case "arrive" -> out.append(word(service.arrive(in.nextInt())));
                case "start" -> out.append(word(service.start(in.nextInt())));
                case "finish" -> out.append(service.finish(in.nextInt(), in.nextInt(), in.nextInt()));
                case "cancel" -> out.append(service.cancel(in.nextInt(), in.nextInt()));
                case "giveup" -> out.append(word(service.giveUp(in.nextInt(), in.nextInt())));
                case "show" -> out.append(service.show(in.nextInt()));
                default -> out.append(service.owes(in.next()));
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

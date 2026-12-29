import java.io.*;
import java.util.*;

interface Carrier {
    int capacity();

    void load(int kg);

    long travel(int km);

    void unload();
}

// TODO: write the carriers Truck, Boat and Plane, each a Carrier

abstract class Dispatch {
    abstract Carrier createCarrier();

    long send(int kg, int km) { return 0; }

    int orders() { return 0; }

    long spent() { return 0; }
}

class RoadDispatch extends Dispatch {
    Carrier createCarrier() { return null; }
}

class WaterDispatch extends Dispatch {
    Carrier createCarrier() { return null; }
}

class AirDispatch extends Dispatch {
    Carrier createCarrier() { return null; }
}

// ---- The program around your classes. ----
class Drone implements Carrier {
    private final List<String> log;

    Drone(List<String> log) { this.log = log; }

    public int capacity() { return 500; }

    public void load(int kg) { log.add("load-" + kg); }

    public long travel(int km) {
        log.add("go-" + km);
        return km;
    }

    public void unload() { log.add("unload"); }
}

class DroneDispatch extends Dispatch {
    final List<String> log = new ArrayList<>();

    Carrier createCarrier() {
        log.add("make");
        return new Drone(log);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        DroneDispatch drone = new DroneDispatch();
        Map<String, Dispatch> ways = Map.of("road", new RoadDispatch(), "water", new WaterDispatch(),
            "air", new AirDispatch(), "drone", drone);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "send" -> {
                    long cost = ways.get(in.next()).send(in.nextInt(), in.nextInt());
                    out.append(cost == -1 ? "refused" : String.valueOf(cost));
                }
                case "log" -> {
                    out.append(drone.log.isEmpty() ? "-" : String.join(" ", drone.log));
                    drone.log.clear();
                }
                case "orders" -> out.append(ways.get(in.next()).orders());
                default -> out.append(ways.get(in.next()).spent());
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

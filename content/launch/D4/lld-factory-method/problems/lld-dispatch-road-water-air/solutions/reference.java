import java.io.*;
import java.util.*;

interface Carrier {
    int capacity();

    void load(int kg);

    long travel(int km);

    void unload();
}

class Truck implements Carrier {
    public int capacity() { return 1000; }

    public void load(int kg) {}

    public long travel(int km) { return 20L * km; }

    public void unload() {}
}

class Boat implements Carrier {
    public int capacity() { return 3000; }

    public void load(int kg) {}

    public long travel(int km) { return 300 + 8L * km; }

    public void unload() {}
}

class Plane implements Carrier {
    private int onBoard = 0;

    public int capacity() { return 400; }

    public void load(int kg) { onBoard += kg; }

    public long travel(int km) { return 15L * km + 2L * onBoard; }

    public void unload() { onBoard = 0; }
}

abstract class Dispatch {
    private static final int PAPER = 50;
    private int orders = 0;
    private long spent = 0;

    abstract Carrier createCarrier();

    final long send(int kg, int km) {
        if (kg == 0) return -1;
        Carrier carrier = createCarrier();
        long cost = PAPER;
        for (int left = kg; left > 0; ) {
            int part = Math.min(left, carrier.capacity());
            carrier.load(part);
            cost += carrier.travel(km);
            carrier.unload();
            left -= part;
        }
        orders++;
        spent += cost;
        return cost;
    }

    int orders() { return orders; }

    long spent() { return spent; }
}

class RoadDispatch extends Dispatch {
    Carrier createCarrier() { return new Truck(); }
}

class WaterDispatch extends Dispatch {
    Carrier createCarrier() { return new Boat(); }
}

class AirDispatch extends Dispatch {
    Carrier createCarrier() { return new Plane(); }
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

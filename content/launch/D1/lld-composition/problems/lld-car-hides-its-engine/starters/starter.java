import java.io.*;
import java.util.*;

interface Engine {
    void start();

    void stop();

    boolean isRunning();

    long pull(long km, int gear);
}

class PetrolEngine implements Engine {
    PetrolEngine(long perKm) {} // TODO

    public void start() {}

    public void stop() {}

    public boolean isRunning() { return false; }

    public long pull(long km, int gear) { return 0; }
}

class Gearbox {
    Gearbox(int top) {}

    int gear() { return 0; }

    boolean up() { return false; }

    boolean down() { return false; }

    void neutral() {}
}

class Car {
    Car(Engine engine, int top) {}

    boolean start() { return false; }

    boolean stop() { return false; }

    boolean shiftUp() { return false; }

    boolean shiftDown() { return false; }

    long drive(long km) { return 0; }

    boolean changeEngine(Engine engine) { return false; }

    boolean isRunning() { return false; }

    int gear() { return 0; }

    long fuelUsed() { return 0; }
}

// ---- The program around your classes. ----
class BatteryEngine implements Engine {
    private final long full;
    private long left = 0;

    BatteryEngine(long km) { full = km; }

    public void start() { left = full; }

    public void stop() { left = 0; }

    public boolean isRunning() { return left > 0; }

    public long pull(long km, int gear) {
        left -= km;
        return km;
    }
}

class Watched implements Engine {
    private final Engine engine;
    int starts = 0, stops = 0, pulls = 0;

    Watched(Engine engine) { this.engine = engine; }

    public void start() {
        starts++;
        engine.start();
    }

    public void stop() {
        stops++;
        engine.stop();
    }

    public boolean isRunning() { return engine.isRunning(); }

    public long pull(long km, int gear) {
        pulls++;
        return engine.pull(km, gear);
    }
}

public class Main {
    static Watched engine(String kind, long n) {
        return new Watched(kind.equals("petrol") ? new PetrolEngine(n) : new BatteryEngine(n));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Car> cars = new HashMap<>();
        Map<String, Watched> engines = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), c = in.next();
            Car car = cars.get(c);
            boolean done = false;
            switch (name) {
                case "car" -> {
                    engines.put(c, engine(in.next(), in.nextLong()));
                    cars.put(c, new Car(engines.get(c), in.nextInt()));
                    continue;
                }
                case "drive" -> {
                    out.append(car.drive(in.nextLong())).append('\n');
                    continue;
                }
                case "state" -> {
                    out.append(car.isRunning() ? "on " : "off ").append(car.gear()).append(' ').append(car.fuelUsed()).append('\n');
                    continue;
                }
                case "calls" -> {
                    Watched e = engines.get(c);
                    out.append(e.starts).append(' ').append(e.stops).append(' ').append(e.pulls).append('\n');
                    continue;
                }
                case "swap" -> {
                    Watched other = engine(in.next(), in.nextLong());
                    done = car.changeEngine(other);
                    if (done) engines.put(c, other);
                }
                case "start" -> done = car.start();
                case "stop" -> done = car.stop();
                case "up" -> done = car.shiftUp();
                default -> done = car.shiftDown();
            }
            out.append(done ? "yes\n" : "no\n");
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

import java.io.*;
import java.util.*;

interface Engine {
    void start();

    void stop();

    boolean isRunning();

    long pull(long km, int gear);
}

class PetrolEngine implements Engine {
    private final long perKm;
    private boolean running = false;

    PetrolEngine(long perKm) { this.perKm = perKm; }

    public void start() { running = true; }

    public void stop() { running = false; }

    public boolean isRunning() { return running; }

    public long pull(long km, int gear) { return km * perKm * (gear == 1 ? 2 : 1); }
}

class Gearbox {
    private final int top;
    private int gear = 0;

    Gearbox(int top) { this.top = top; }

    int gear() { return gear; }

    boolean up() {
        if (gear == top) return false;
        gear++;
        return true;
    }

    boolean down() {
        if (gear == 0) return false;
        gear--;
        return true;
    }

    void neutral() { gear = 0; }
}

class Car {
    private Engine engine;
    private final Gearbox gearbox;
    private long fuel = 0;

    Car(Engine engine, int top) {
        this.engine = engine;
        this.gearbox = new Gearbox(top);
    }

    boolean start() {
        if (isRunning() || gear() != 0) return false;
        engine.start();
        return true;
    }

    boolean stop() {
        if (!isRunning()) return false;
        engine.stop();
        gearbox.neutral();
        return true;
    }

    boolean shiftUp() { return isRunning() && gearbox.up(); }

    boolean shiftDown() { return gearbox.down(); }

    long drive(long km) {
        if (!isRunning() || gear() == 0) return 0;
        long used = engine.pull(km, gear());
        fuel += used;
        return used;
    }

    boolean changeEngine(Engine other) {
        if (isRunning()) return false;
        engine = other;
        return true;
    }

    boolean isRunning() { return engine.isRunning(); }

    int gear() { return gearbox.gear(); }

    long fuelUsed() { return fuel; }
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

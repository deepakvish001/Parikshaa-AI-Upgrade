import java.io.*;
import java.util.*;

interface Aircraft {
    String name();
    int need();
    void onCleared();
}

interface Tower {
    String request(Aircraft aircraft);
    boolean release(String name);
    boolean cancel(String name);
}

class Plane implements Aircraft {
    Plane(String name, int fuel, Tower tower) {} // TODO

    public String name() { return ""; }

    public int need() { return 0; }

    public void onCleared() {}

    void burn(int minutes) {}

    String land() { return ""; }

    boolean leave() { return false; }

    boolean divert() { return false; }

    String state() { return ""; }
}

class ControlTower implements Tower {
    public String request(Aircraft aircraft) { return ""; }

    public boolean release(String name) { return false; }

    public boolean cancel(String name) { return false; }

    String onRunway() { return ""; }

    List<String> waiting() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Drone implements Aircraft {
    private final String name;
    final Tower tower;
    int level;

    Drone(String name, int need, Tower tower) {
        this.name = name;
        this.level = need;
        this.tower = tower;
    }

    public String name() { return name; }

    public int need() { return level; }

    public void onCleared() {
        Main.out.append(name).append(" in and out\n");
        tower.release(name);
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static String dash(String s) { return s.isEmpty() ? "-" : s; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, ControlTower> towers = Map.of("north", new ControlTower(), "south", new ControlTower());
        Map<String, Plane> planes = new HashMap<>();
        Map<String, Drone> drones = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String c = in.next(), name = in.next(), line = null;
            Plane p = planes.get(name);
            Drone d = drones.get(name);
            switch (c) {
                case "plane" -> planes.put(name, new Plane(name, in.nextInt(), towers.get(in.next())));
                case "drone" -> drones.put(name, new Drone(name, in.nextInt(), towers.get(in.next())));
                case "land" -> line = p != null ? p.land() : d.tower.request(d);
                case "divert" -> line = (p != null ? p.divert() : d.tower.cancel(name)) ? "yes" : "no";
                case "leave" -> line = p.leave() ? "yes" : "no";
                case "burn" -> p.burn(in.nextInt());
                case "raise" -> d.level = in.nextInt();
                case "state" -> line = p.state();
                default -> {
                    ControlTower t = towers.get(name);
                    line = dash(t.onRunway()) + " | " + dash(String.join(" ", t.waiting()));
                }
            }
            if (line != null) out.append(line).append('\n');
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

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
    private final String name;
    private final Tower tower;
    private int fuel;
    private String state = "flying";

    Plane(String name, int fuel, Tower tower) {
        this.name = name;
        this.fuel = fuel;
        this.tower = tower;
    }

    public String name() { return name; }

    public int need() { return Math.max(0, 100 - fuel); }

    public void onCleared() { state = "runway"; }

    void burn(int minutes) { fuel = Math.max(0, fuel - minutes); }

    String land() {
        String answer = tower.request(this);
        if (answer.equals("wait")) state = "waiting";
        return answer;
    }

    boolean leave() {
        boolean gone = tower.release(name);
        if (gone) state = "parked";
        return gone;
    }

    boolean divert() {
        boolean gone = tower.cancel(name);
        if (gone) state = "flying";
        return gone;
    }

    String state() { return state; }
}

class ControlTower implements Tower {
    private Aircraft runway = null;
    private final List<Aircraft> line = new ArrayList<>();

    public String request(Aircraft aircraft) {
        if (aircraft == runway || line.contains(aircraft)) return "again";
        line.add(aircraft);
        if (runway != null) return "wait";
        giveRunway();
        return "cleared";
    }

    public boolean release(String name) {
        if (!onRunway().equals(name)) return false;
        runway = null;
        giveRunway();
        return true;
    }

    public boolean cancel(String name) { return line.removeIf(a -> a.name().equals(name)); }

    String onRunway() { return runway == null ? "" : runway.name(); }

    List<String> waiting() {
        List<String> names = new ArrayList<>();
        for (Aircraft a : inOrder()) names.add(a.name());
        return names;
    }

    private List<Aircraft> inOrder() {
        List<Aircraft> order = new ArrayList<>(line);
        order.sort((a, b) -> Integer.compare(b.need(), a.need()));
        return order;
    }

    private void giveRunway() {
        if (line.isEmpty()) return;
        Aircraft chosen = inOrder().get(0);
        line.remove(chosen);
        runway = chosen;
        chosen.onCleared();
    }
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

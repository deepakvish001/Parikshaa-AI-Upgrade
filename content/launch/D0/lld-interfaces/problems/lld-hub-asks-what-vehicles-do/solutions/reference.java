import java.io.*;
import java.util.*;

interface Vehicle {
    String name();
}

interface Seats {
    int board(int people);
}

interface Cargo {
    int load(int kilos);
}

interface Charges {
    int charge(int units);
}

class Bus implements Vehicle, Seats {
    private final String name;
    private int free;

    Bus(String name, int seats) {
        this.name = name;
        this.free = seats;
    }

    public String name() { return name; }

    public int board(int people) {
        int took = Math.min(people, free);
        free -= took;
        return took;
    }
}

class Truck implements Vehicle, Cargo {
    private final String name;
    private int room;

    Truck(String name, int kilos) {
        this.name = name;
        this.room = kilos;
    }

    public String name() { return name; }

    public int load(int kilos) {
        int took = Math.min(kilos, room);
        room -= took;
        return took;
    }
}

class Van implements Vehicle, Seats, Cargo, Charges {
    private static final int PER_PLACE = 20;
    private final String name;
    private int places, need;

    Van(String name, int places, int units) {
        this.name = name;
        this.places = places;
        this.need = units;
    }

    public String name() { return name; }

    public int board(int people) {
        int took = Math.min(people, places);
        places -= took;
        return took;
    }

    public int load(int kilos) {
        int took = Math.min(kilos, places * PER_PLACE);
        places -= (took + PER_PLACE - 1) / PER_PLACE;
        return took;
    }

    public int charge(int units) {
        int took = Math.min(units, need);
        need -= took;
        return took;
    }
}

class Hub {
    private final Map<String, Vehicle> vehicles = new LinkedHashMap<>();

    boolean arrive(Vehicle vehicle) { return vehicles.putIfAbsent(vehicle.name(), vehicle) == null; }

    boolean leave(String name) { return vehicles.remove(name) != null; }

    int seatPeople(int n) {
        for (Seats v : able(Seats.class)) if (n > 0) n -= v.board(n);
        return n;
    }

    int loadGoods(int n) {
        for (Cargo v : able(Cargo.class)) if (n > 0) n -= v.load(n);
        return n;
    }

    int givePower(int n) {
        for (Charges v : able(Charges.class)) if (n > 0) n -= v.charge(n);
        return n;
    }

    List<String> whoCan(String what) {
        Class<?> kind = what.equals("board") ? Seats.class : what.equals("load") ? Cargo.class : Charges.class;
        List<String> names = new ArrayList<>();
        for (Vehicle v : vehicles.values()) if (kind.isInstance(v)) names.add(v.name());
        return names;
    }

    private <T> List<T> able(Class<T> kind) {
        List<T> found = new ArrayList<>();
        for (Vehicle v : vehicles.values()) if (kind.isInstance(v)) found.add(kind.cast(v));
        return found;
    }
}

// ---- The program around your classes. ----
class Boat implements Vehicle, Seats, Charges {
    static int asked = 0;
    private final String name;
    private int free, need;

    Boat(String name, int seats, int units) {
        this.name = name;
        this.free = seats;
        this.need = units;
    }

    public String name() { return name; }

    public int board(int people) {
        asked++;
        int took = Math.min(people, free) / 2 * 2;
        free -= took;
        return took;
    }

    public int charge(int units) {
        asked++;
        int took = Math.min(units, need);
        need -= took;
        return took;
    }
}

class Cycle implements Vehicle {
    private final String name;

    Cycle(String name) { this.name = name; }

    public String name() { return name; }
}

public class Main {
    private static final Map<String, Vehicle> made = new HashMap<>();

    static void make(Vehicle vehicle) { made.put(vehicle.name(), vehicle); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Hub hub = new Hub();
        for (int q = in.nextInt(); q > 0; q--) {
            Object answer = null;
            switch (in.next()) {
                case "bus" -> make(new Bus(in.next(), in.nextInt()));
                case "truck" -> make(new Truck(in.next(), in.nextInt()));
                case "van" -> make(new Van(in.next(), in.nextInt(), in.nextInt()));
                case "boat" -> make(new Boat(in.next(), in.nextInt(), in.nextInt()));
                case "cycle" -> make(new Cycle(in.next()));
                case "new" -> hub = new Hub();
                case "arrive" -> answer = hub.arrive(made.get(in.next())) ? "in" : "already";
                case "leave" -> answer = hub.leave(in.next()) ? "left" : "absent";
                case "people" -> answer = hub.seatPeople(in.nextInt());
                case "goods" -> answer = hub.loadGoods(in.nextInt());
                case "power" -> answer = hub.givePower(in.nextInt());
                case "can" -> {
                    String line = String.join(" ", hub.whoCan(in.next()));
                    answer = line.isEmpty() ? "-" : line;
                }
                default -> answer = Boat.asked;
            }
            if (answer != null) out.append(answer).append('\n');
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

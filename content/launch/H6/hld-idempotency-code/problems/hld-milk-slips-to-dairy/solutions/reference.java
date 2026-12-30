import java.io.*;
import java.util.*;

record Slip(String slip, String farmer, int litres) {}

class Centre {
    private final Disk disk;

    Centre(Disk disk) {
        this.disk = disk;
    }

    void record(String slip, String farmer, int litres) {
        if (disk.get("seen " + slip) != null) return;
        List<Slip> waiting = new ArrayList<>(waiting());
        waiting.add(new Slip(slip, farmer, litres));
        disk.save(Map.of("seen " + slip, 1, "total " + farmer, total(farmer) + litres, "waiting", waiting));
    }

    List<Slip> waiting() {
        List<Slip> waiting = disk.get("waiting");
        return waiting == null ? List.of() : waiting;
    }

    void receipt(String slip) {
        disk.save(Map.of("waiting", waiting().stream().filter(w -> !w.slip().equals(slip)).toList()));
    }

    int total(String farmer) {
        Integer total = disk.get("total " + farmer);
        return total == null ? 0 : total;
    }
}

class Office {
    private final Disk disk;

    Office(Disk disk) {
        this.disk = disk;
    }

    void receive(String slip, String farmer, int litres) {
        if (disk.get("got " + slip) != null) return;
        disk.save(Map.of("got " + slip, 1, "total " + farmer, total(farmer) + litres));
    }

    int total(String farmer) {
        Integer total = disk.get("total " + farmer);
        return total == null ? 0 : total;
    }
}

// ---- The program around your classes. ----
class Crash extends Error {}

class Disk {
    private final Map<String, Object> values = new HashMap<>();
    String plan = "";

    /** The value saved under a name, with the type it was saved with, or null: Integer total = disk.get("a name"). */
    @SuppressWarnings("unchecked")
    <T> T get(String name) {
        return (T) copy(values.get(name));
    }

    /** Values are Integer, Long, String, Slip, and a List or a Map (with String keys) of these. */
    void save(Map<String, ?> more) {
        String now = plan;
        plan = "";
        if (now.equals("before")) throw new Crash();
        more.forEach((name, value) -> values.put(name, copy(value)));
        if (!now.isEmpty()) throw new Crash();
    }

    private static Object copy(Object value) {
        if (value instanceof List<?> list) {
            List<Object> out = new ArrayList<>();
            for (Object x : list) out.add(copy(x));
            return out;
        }
        if (value instanceof Map<?, ?> map) {
            Map<Object, Object> out = new LinkedHashMap<>();
            map.forEach((k, v) -> out.put(k, copy(v)));
            return out;
        }
        if (value == null || value instanceof Number || value instanceof String || value instanceof Slip) return value;
        throw new IllegalArgumentException("the disk cannot save a " + value.getClass().getSimpleName());
    }
}

/** One server: its disk, its present object, and the crash that waits for it. */
class Side<T> {
    private final java.util.function.Function<Disk, T> make;
    private final Disk disk = new Disk();
    private String when;
    private int k = 0; // 0: no crash waits
    T now;

    Side(java.util.function.Function<Disk, T> make) {
        this.make = make;
        now = make.apply(disk);
    }

    void crash(String when, int k) {
        this.when = when;
        this.k = k;
    }

    /** True when the call came to its end without a crash. */
    boolean call(java.util.function.Consumer<T> action) {
        if (k > 0 && --k == 0) disk.plan = when;
        try {
            action.accept(now);
            if (!disk.plan.isEmpty()) throw new Crash();
            return true;
        } catch (Crash e) {
            disk.plan = "";
            now = make.apply(disk);
            return false;
        }
    }
}

public class Main {
    private static final Side<Centre> centre = new Side<>(Centre::new);
    private static final Side<Office> office = new Side<>(Office::new);

    private static void arrive(Slip s, boolean back) {
        if (office.call(o -> o.receive(s.slip(), s.farmer(), s.litres())) && back) centre.call(c -> c.receipt(s.slip()));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        List<Slip> late = new ArrayList<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "milk" -> {
                    int litres = Integer.parseInt(w[3]);
                    if (!centre.call(c -> c.record(w[1], w[2], litres))) centre.call(c -> c.record(w[1], w[2], litres));
                }
                case "crash" -> (w[1].equals("centre") ? centre : office).crash(w[2], Integer.parseInt(w[3]));
                case "round" -> {
                    List<Slip> copies = late;
                    late = new ArrayList<>();
                    for (Slip slip : copies) arrive(slip, true);
                    int i = 0;
                    for (Slip slip : List.copyOf(centre.now.waiting())) {
                        char fate = w[1].charAt(i++ % w[1].length());
                        for (int times = fate == 'x' ? 0 : fate == '2' ? 2 : 1; times > 0; times--) arrive(slip, fate != 'r');
                        if (fate == 'l') late.add(slip);
                    }
                    out.append("waiting ").append(centre.now.waiting().size()).append('\n');
                }
                default -> out.append(w[1] + " " + centre.now.total(w[1]) + " " + office.now.total(w[1]) + "\n");
            }
        }
        System.out.print(out);
    }
}

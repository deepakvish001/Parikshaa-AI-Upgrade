import java.io.*;
import java.util.*;

/** Sends a load for this day to the database and returns the load's number. */
interface Starter {
    int start(String day);
}

class SlotDesk {
    private record Load(int number, String day, List<String> callers) {}

    private record Kept(int slots, int end) {}

    private final Starter starter;
    private final int keep;
    private final Map<Integer, Load> waiting = new HashMap<>();
    private final Map<String, Load> open = new HashMap<>(); // day: the load that new callers may join
    private final Map<String, Kept> kept = new HashMap<>();

    SlotDesk(Starter starter, int keep) {
        this.starter = starter;
        this.keep = keep;
    }

    Integer ask(int now, String caller, String day) {
        Kept known = kept.get(day);
        if (known != null && now < known.end()) return known.slots();
        Load load = open.get(day);
        if (load == null) {
            load = new Load(starter.start(day), day, new ArrayList<>());
            open.put(day, load);
            waiting.put(load.number(), load);
        }
        load.callers().add(caller);
        return null;
    }

    List<String> loaded(int now, int number, Integer slots) {
        Load load = waiting.remove(number);
        if (open.get(load.day()) == load) {
            open.remove(load.day());
            if (slots != null) kept.put(load.day(), new Kept(slots, now + keep));
        }
        return load.callers();
    }

    void booked(int now, String day) {
        open.remove(day);
        kept.remove(day);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int keep = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        List<Boolean> replied = new ArrayList<>(); // replied.get(n - 1): has load n a reply?
        SlotDesk desk = new SlotDesk(day -> {
            replied.add(false);
            out.append("load ").append(replied.size()).append(' ').append(day).append('\n');
            return replied.size();
        }, keep);
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("ask")) {
                Integer slots = desk.ask(now, w[2], w[3]);
                out.append(w[2]).append(' ').append(slots == null ? "waits" : slots.toString()).append('\n');
            } else if (w[0].equals("booked")) {
                desk.booked(now, w[2]);
            } else {
                int load = Integer.parseInt(w[2]);
                if (load > replied.size() || replied.get(load - 1)) continue;
                replied.set(load - 1, true);
                Integer slots = w[0].equals("answer") ? Integer.valueOf(w[3]) : null;
                for (String caller : desk.loaded(now, load, slots)) {
                    out.append(caller).append(' ').append(slots == null ? "sorry" : slots.toString()).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}

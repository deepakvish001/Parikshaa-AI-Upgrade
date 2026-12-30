import java.io.*;
import java.util.*;

/** Sends a load for this day to the database and returns the load's number. */
interface Starter {
    int start(String day);
}

class SlotDesk {
    SlotDesk(Starter starter, int keep) {
        // TODO: starter.start(day) starts a load and gives its number
    }

    Integer ask(int now, String caller, String day) {
        return null;
    }

    List<String> loaded(int now, int load, Integer slots) {
        return List.of();
    }

    void booked(int now, String day) {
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

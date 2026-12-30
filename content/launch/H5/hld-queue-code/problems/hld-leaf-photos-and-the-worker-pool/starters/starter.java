import java.io.*;
import java.util.*;

/** What a tick returns: the pool's size, and the names handed out, in order. */
record Tick(int size, List<String> names) {}

class LeafDesk {
    LeafDesk(int step, int per, int low, int high, int rest) {
        // TODO: the settings, the pool and the photos
    }

    void add(int now, String name, int urgency) {
    }

    void done(int now, String name) {
    }

    void crash(int now, String name) {
    }

    Tick tick(int now) {
        return new Tick(0, List.of());
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        LeafDesk desk = new LeafDesk(s[0], s[1], s[2], s[3], s[4]);
        List<String> held = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                desk.add(now, w[2], Integer.parseInt(w[3]));
            } else if (w[0].equals("tick")) {
                Tick tick = desk.tick(now);
                held.addAll(tick.names());
                out.append(tick.size()).append(" ").append(tick.names().isEmpty() ? "-" : String.join(" ", tick.names())).append("\n");
            } else if (Integer.parseInt(w[2]) <= held.size()) {
                String name = held.remove(Integer.parseInt(w[2]) - 1);
                if (w[0].equals("done")) desk.done(now, name);
                else desk.crash(now, name);
            }
        }
        System.out.print(out);
    }
}

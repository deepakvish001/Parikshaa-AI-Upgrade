import java.io.*;
import java.util.*;

/** A room and its student; the name null is a delete mark. */
record Entry(int room, String name) {}

class RoomLevels {
    /** levels.get(0) is the run of level 1. The program prints from this list. */
    final List<List<Entry>> levels = new ArrayList<>();

    RoomLevels(int base, int grow) {
        // TODO
    }

    void flush(List<Entry> run) {
    }
}

// ---- The program around your class. ----
public class Main {
    static String text(List<Entry> run) {
        if (run.isEmpty()) return "empty";
        StringJoiner line = new StringJoiner(" ");
        for (Entry e : run) line.add(e.room() + "=" + (e.name() == null ? "-" : e.name()));
        return line.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        RoomLevels rooms = new RoomLevels(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            boolean flush = w[0].equals("flush");
            if (flush) {
                List<Entry> run = new ArrayList<>();
                for (int k = 1; k < w.length; k++) {
                    String[] e = w[k].split("=");
                    run.add(new Entry(Integer.parseInt(e[0]), e[1].equals("-") ? null : e[1]));
                }
                rooms.flush(run);
            }
            int count = rooms.levels.size();
            while (count > 0 && rooms.levels.get(count - 1).isEmpty()) count--;
            if (count == 0) {
                out.append("empty\n");
            } else if (flush) {
                StringJoiner sizes = new StringJoiner(" ");
                for (int k = 0; k < count; k++) sizes.add("" + rooms.levels.get(k).size());
                out.append(sizes).append('\n');
            } else {
                for (int k = 0; k < count; k++) out.append(k + 1).append(": ").append(text(rooms.levels.get(k))).append('\n');
            }
        }
        System.out.print(out);
    }
}

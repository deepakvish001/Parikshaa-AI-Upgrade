import java.io.*;
import java.util.*;

/** A room and its student; the name null is a delete mark. */
record Entry(int room, String name) {}

class RoomLevels {
    /** levels.get(0) is the run of level 1. The program prints from this list. */
    final List<List<Entry>> levels = new ArrayList<>();

    private final int base, grow;

    RoomLevels(int base, int grow) {
        this.base = base;
        this.grow = grow;
    }

    void flush(List<Entry> run) {
        List<Entry> coming = run;
        long most = base;
        for (int at = 0; ; at++, most *= grow) {
            if (at == levels.size()) levels.add(List.of());
            List<Entry> merged = merge(coming, levels.get(at), levels.subList(at + 1, levels.size()));
            if (merged.size() <= most) {
                levels.set(at, merged);
                return;
            }
            levels.set(at, List.of());
            coming = merged;
        }
    }

    /** One sorted run; a mark stays only while a level below may hold its room. */
    private static List<Entry> merge(List<Entry> newer, List<Entry> older, List<List<Entry>> below) {
        List<Entry> out = new ArrayList<>();
        int i = 0, j = 0;
        while (i < newer.size() || j < older.size()) {
            Entry entry;
            if (j == older.size() || (i < newer.size() && newer.get(i).room() <= older.get(j).room())) {
                entry = newer.get(i++);
                if (j < older.size() && older.get(j).room() == entry.room()) j++;
            } else {
                entry = older.get(j++);
            }
            if (entry.name() != null || below.stream().anyMatch(run -> mayHold(run, entry.room()))) out.add(entry);
        }
        return out;
    }

    private static boolean mayHold(List<Entry> run, int room) {
        return !run.isEmpty() && run.get(0).room() <= room && room <= run.get(run.size() - 1).room();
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

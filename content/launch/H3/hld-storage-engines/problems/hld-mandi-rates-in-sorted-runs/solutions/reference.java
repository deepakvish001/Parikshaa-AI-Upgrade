import java.io.*;
import java.util.*;

/** A pair of a run. */
record Rate(String crop, int rate) {}

class RateStore {
    private record Ends(String first, String last) {}

    private final int limit;
    private final Disk disk;
    private final TreeMap<String, Integer> table = new TreeMap<>();
    private final List<Ends> ends = new ArrayList<>();

    RateStore(int limit, Disk disk) {
        this.limit = limit;
        this.disk = disk;
    }

    void put(String crop, int rate) {
        table.put(crop, rate);
        if (table.size() < limit) return;
        List<Rate> run = new ArrayList<>();
        table.forEach((name, value) -> run.add(new Rate(name, value)));
        disk.write(run);
        ends.add(new Ends(table.firstKey(), table.lastKey()));
        table.clear();
    }

    Integer get(String crop) {
        if (table.containsKey(crop)) return table.get(crop);
        for (int run = ends.size() - 1; run >= 0; run--) {
            Ends e = ends.get(run);
            if (crop.compareTo(e.first()) < 0 || crop.compareTo(e.last()) > 0) continue;
            Integer rate = disk.look(run, crop);
            if (rate != null) return rate;
        }
        return null;
    }
}

// ---- The disk and the program around your class. ----
class Disk {
    private final List<Map<String, Integer>> runs = new ArrayList<>();
    private final StringBuilder out;
    int looks = 0;

    Disk(StringBuilder out) {
        this.out = out;
    }

    void write(List<Rate> pairs) {
        Map<String, Integer> run = new HashMap<>();
        for (int i = 0; i < pairs.size(); i++) {
            if (i > 0 && pairs.get(i - 1).crop().compareTo(pairs.get(i).crop()) >= 0) {
                out.append("run not sorted\n");
                break;
            }
        }
        for (Rate pair : pairs) run.put(pair.crop(), pair.rate());
        runs.add(run);
    }

    /** The crop's rate in this run, or null. */
    Integer look(int run, String crop) {
        looks++;
        return runs.get(run).get(crop);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        Disk disk = new Disk(out);
        RateStore store = new RateStore(Integer.parseInt(in.readLine().trim()), disk);
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("put")) {
                store.put(w[1], Integer.parseInt(w[2]));
                continue;
            }
            disk.looks = 0;
            Integer rate = store.get(w[1]);
            out.append(rate == null ? "none" : rate.toString()).append(' ').append(disk.looks).append('\n');
        }
        System.out.print(out);
    }
}

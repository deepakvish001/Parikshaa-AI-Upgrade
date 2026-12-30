import java.io.*;
import java.util.*;

/** A pair of a run. */
record Rate(String crop, int rate) {}

class RateStore {
    RateStore(int limit, Disk disk) {
        // TODO: the memory table, and what you keep about each run
    }

    void put(String crop, int rate) {
    }

    Integer get(String crop) {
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

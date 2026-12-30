import java.io.*;
import java.util.*;

/** Where a scan lies. */
record Spot(int partition, int offset) {}

class Log {
    /** The partition of a key: the sum of its character codes, modulo parts. */
    static int place(String key, int parts) {
        return key.chars().sum() % parts;
    }

    private final List<List<String>> rows = new ArrayList<>();
    private final Map<String, int[]> at = new HashMap<>(); // group -> its read position in each partition
    private final Map<String, int[]> saved = new HashMap<>();

    Log(int parts) {
        for (int part = 0; part < parts; part++) rows.add(new ArrayList<>());
    }

    Spot append(String key, String text) {
        int part = place(key, rows.size());
        List<String> row = rows.get(part);
        row.add(text);
        return new Spot(part, row.size() - 1);
    }

    void join(String group, String start) {
        at.put(group, rows.stream().mapToInt(row -> start.equals("new") ? row.size() : 0).toArray());
        commit(group);
    }

    List<String> read(String group, int part, int limit) {
        List<String> row = rows.get(part);
        int begin = at.get(group)[part];
        int end = Math.min(row.size(), begin + limit);
        at.get(group)[part] = end;
        return new ArrayList<>(row.subList(begin, end));
    }

    void commit(String group) {
        saved.put(group, at.get(group).clone());
    }

    void restart(String group) {
        at.put(group, saved.get(group).clone());
    }

    int lag(String group) {
        int scans = rows.stream().mapToInt(List::size).sum();
        return scans - Arrays.stream(saved.get(group)).sum();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Log log = new Log(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "add" -> {
                    Spot spot = log.append(w[1], w[2]);
                    out.append(spot.partition()).append(" ").append(spot.offset()).append("\n");
                }
                case "join" -> log.join(w[1], w[2]);
                case "read" -> {
                    List<String> texts = log.read(w[1], Integer.parseInt(w[2]), Integer.parseInt(w[3]));
                    out.append(texts.isEmpty() ? "-" : String.join(" ", texts)).append("\n");
                }
                case "commit" -> log.commit(w[1]);
                case "restart" -> log.restart(w[1]);
                default -> out.append(log.lag(w[1])).append("\n");
            }
        }
        System.out.print(out);
    }
}

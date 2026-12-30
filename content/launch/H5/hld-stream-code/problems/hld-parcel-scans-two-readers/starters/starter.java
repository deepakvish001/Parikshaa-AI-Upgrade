import java.io.*;
import java.util.*;

/** Where a scan lies. */
record Spot(int partition, int offset) {}

class Log {
    /** The partition of a key: the sum of its character codes, modulo parts. */
    static int place(String key, int parts) {
        return key.chars().sum() % parts;
    }

    private final int parts;

    Log(int parts) {
        // TODO: the partitions, and what you keep for each group
        this.parts = parts;
    }

    Spot append(String key, String text) {
        return new Spot(place(key, parts), 0);
    }

    void join(String group, String start) {
    }

    List<String> read(String group, int part, int limit) {
        return List.of();
    }

    void commit(String group) {
    }

    void restart(String group) {
    }

    int lag(String group) {
        return 0;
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

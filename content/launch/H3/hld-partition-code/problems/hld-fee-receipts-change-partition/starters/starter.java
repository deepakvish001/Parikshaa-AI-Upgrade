import java.io.*;
import java.util.*;

/** A receipt that changes its partition, with the partition before and after. */
record Move(String key, int from, int to) {}

class Partitions {
    /** The hash of the statement: a number from 0 to 9940. */
    static int code(String key) {
        long h = 0;
        for (char c : key.toCharArray()) {
            h += c;
            h = h * h * h % 9941;
        }
        return (int) h;
    }

    Partitions(int count) {
        // TODO: the count, and what is stored
    }

    int put(String key) {
        return 0;
    }

    List<Move> resize(int count) {
        return new ArrayList<>();
    }

    int[] loads() {
        return new int[0];
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Partitions store = new Partitions(Integer.parseInt(in.readLine().trim()));
        Set<String> keys = new HashSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("put")) {
                keys.add(w[1]);
                out.append(w[1]).append(" ").append(store.put(w[1])).append("\n");
            } else if (w[0].equals("resize")) {
                List<Move> moves = store.resize(Integer.parseInt(w[1]));
                for (Move m : moves) out.append(m.key() + " " + m.from() + " -> " + m.to() + "\n");
                out.append("moved " + moves.size() + " of " + keys.size() + "\n");
            } else {
                out.append("loads");
                for (int load : store.loads()) out.append(" ").append(load);
                out.append("\n");
            }
        }
        System.out.print(out);
    }
}

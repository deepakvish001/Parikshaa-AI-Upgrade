import java.io.*;
import java.util.*;

/** What a split did: the number that was split, the new number and where the new partition starts. */
record Split(int from, int to, int start) {}

class Ranges {
    Ranges(int limit) {
        // TODO: one partition, number 1, from 0 on
    }

    Split add(int meter) {
        return null;
    }

    int find(int meter) {
        return 0;
    }

    List<Integer> scan(int low, int high) {
        return new ArrayList<>();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Ranges ranges = new Ranges(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int meter = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                Split s = ranges.add(meter);
                if (s != null) out.append("split " + s.from() + " " + s.to() + " " + s.start() + "\n");
            } else if (w[0].equals("find")) {
                out.append(meter + " " + ranges.find(meter) + "\n");
            } else {
                out.append("scan");
                for (int number : ranges.scan(meter, Integer.parseInt(w[2]))) out.append(" ").append(number);
                out.append("\n");
            }
        }
        System.out.print(out);
    }
}

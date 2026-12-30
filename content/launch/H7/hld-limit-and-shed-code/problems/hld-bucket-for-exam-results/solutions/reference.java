import java.io.*;
import java.util.*;

class Buckets {
    private static class Bucket {
        long level;
        int last; // the second the level was true

        Bucket(long level, int last) {
            this.level = level;
            this.last = last;
        }
    }

    // Levels are counted in parts: `unit` parts make one token, and a second adds `gain` parts.
    private final long gain, unit, full;
    private final Map<String, Bucket> buckets = new HashMap<>();

    Buckets(int size, int tokens, int seconds) {
        gain = tokens;
        unit = seconds;
        full = (long) size * seconds;
    }

    long ask(String user, int now, int cost) {
        Bucket bucket = buckets.computeIfAbsent(user, name -> new Bucket(full, now));
        bucket.level = Math.min(full, bucket.level + (now - bucket.last) * gain);
        bucket.last = now;
        long price = cost * unit;
        if (bucket.level < price) return (price - bucket.level + gain - 1) / gain;
        bucket.level -= price;
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Buckets buckets = new Buckets(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            long wait = buckets.ask(w[2], Integer.parseInt(w[1]), Integer.parseInt(w[3]));
            out.append(w[2]).append(wait == 0 ? " served" : " wait " + wait).append("\n");
        }
        System.out.print(out);
    }
}

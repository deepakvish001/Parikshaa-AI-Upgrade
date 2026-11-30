import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        // TreeMap<Integer, Long> minute -> change. The entries come out in key order, so 1 walk
        // turns each value into the level just after that minute. The level needs long.
        TreeMap<Integer, Long> level = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int t = (int) in.nval;
            in.nextToken();
            level.merge(t, (long) in.nval, Long::sum);
        }
        long cur = 0, best = -1;
        int bestT = 0;
        for (Map.Entry<Integer, Long> e : level.entrySet()) {
            cur += e.getValue();                                               // viz: step
            e.setValue(cur);
            if (cur > best) {
                best = cur;
                bestT = e.getKey();                                            // viz: peak
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(bestT).append('\n');
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            // floorEntry(x) is the last minute <= x, or null when x is before the first minute.
            Map.Entry<Integer, Long> f = level.floorEntry(x);
            out.append(f == null ? 0L : f.getValue()).append('\n');            // viz: ask
        }
        System.out.print(out);
    }
}

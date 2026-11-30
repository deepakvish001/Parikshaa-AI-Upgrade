import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the level in int. Once the tank holds more than 2147483647 litres the sum wraps
    // to a negative number, so the peak and many answers come out wrong.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        TreeMap<Integer, Integer> level = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int t = (int) in.nval;
            in.nextToken();
            level.merge(t, (int) in.nval, Integer::sum);
        }
        int cur = 0, best = -1, bestT = 0;
        for (Map.Entry<Integer, Integer> e : level.entrySet()) {
            cur += e.getValue();
            e.setValue(cur);
            if (cur > best) {
                best = cur;
                bestT = e.getKey();
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(bestT).append('\n');
        for (int j = 0; j < q; j++) {
            in.nextToken();
            Map.Entry<Integer, Integer> f = level.floorEntry((int) in.nval);
            out.append(f == null ? 0 : f.getValue()).append('\n');
        }
        System.out.print(out);
    }
}

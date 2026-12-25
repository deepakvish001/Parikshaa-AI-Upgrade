import java.io.*;
import java.util.*;

public class Main {
    // Battery units used when the board goes up t times from a.
    static long bulbUnits(int[] cost, long a, long t) {
        long total = 0;
        for (int i = 0; i < cost.length; i++) {
            long flips = ((a + t) >> i) - (a >> i);
            total += flips * cost[i];  // viz: bulb
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int bulbs = in.nextInt();
        int q = in.nextInt();
        int[] cost = new int[bulbs];
        for (int i = 0; i < bulbs; i++) cost[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong();
            long t = in.nextLong();
            out.append(bulbUnits(cost, a, t)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

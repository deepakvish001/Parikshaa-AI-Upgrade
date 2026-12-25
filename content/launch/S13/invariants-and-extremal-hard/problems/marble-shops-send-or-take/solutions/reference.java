import java.io.*;
import java.util.*;

public class Main {
    // All arrays use indexes 1..n. Return the smallest cost, or -1.
    static long cheapestMoves(int n, int[] p, int[] have, int[] want, int[] cost) {
        long[] extra = new long[n + 1];
        long[] sends = new long[n + 1];
        for (int v = 1; v <= n; v++) extra[v] = have[v] - want[v];
        for (int v = n; v > 1; v--) extra[p[v]] += extra[v];
        if (extra[1] != 0) return -1;
        for (int v = 2; v <= n; v++) {
            sends[v] = sends[p[v]] + extra[v];  // viz: link
        }
        // sends fits in 40 bits, so the cost can sit in the low bits of the sort key
        long[] order = new long[n];
        long total = 0, seen = 0, shift = 0;
        for (int v = 1; v <= n; v++) {
            order[v - 1] = sends[v] * 128 + cost[v];
            total += cost[v];
        }
        Arrays.sort(order);
        for (long key : order) {
            seen += key & 127;
            if (2 * seen >= total) {
                shift = key >> 7;
                break;
            }
        }
        long answer = 0;
        for (int v = 1; v <= n; v++) answer += cost[v] * Math.abs(sends[v] - shift);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1], have = new int[n + 1], want = new int[n + 1], cost = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) have[i] = in.nextInt();
        for (int i = 1; i <= n; i++) want[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        System.out.println(cheapestMoves(n, p, have, want, cost));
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

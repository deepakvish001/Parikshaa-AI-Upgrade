import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] total, lazy;
    static void apply(int node, long factor) {
        total[node] = total[node] * factor % MOD;
        lazy[node] = lazy[node] * factor % MOD;
    }
    // s is 0-based. Return the sum of points modulo 1000000007.
    static int totalPoints(int n, int[] s) {
        int[] speeds = s.clone();
        java.util.Arrays.sort(speeds);
        int distinct = 0;
        for (int i = 0; i < n; i++)
            if (distinct == 0 || speeds[i] != speeds[distinct - 1]) speeds[distinct++] = speeds[i];
        int size = 1, depth = 0;
        while (size < distinct) {
            size *= 2;
            depth++;
        }
        total = new long[2 * size];
        lazy = new long[2 * size];
        java.util.Arrays.fill(lazy, 1);
        for (int speed : s) {
            int leaf = size + java.util.Arrays.binarySearch(speeds, 0, distinct, speed);
            long below = 0;
            for (int level = depth - 1; level >= 0; level--) {
                int node = leaf >> (level + 1);
                if (lazy[node] != 1) {
                    apply(2 * node, lazy[node]);
                    apply(2 * node + 1, lazy[node]);
                    lazy[node] = 1;
                }
                if ((leaf >> level & 1) == 1) below += total[2 * node];
                else apply(2 * node + 1, 2);
            }
            total[leaf] = (2 * total[leaf] + speed * ((1 + below) % MOD)) % MOD;  // viz: add
            for (int node = leaf >> 1; node > 0; node >>= 1)
                total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
        }
        return (int) total[1];  // viz: end
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(totalPoints(n, s));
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

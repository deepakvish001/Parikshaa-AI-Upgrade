import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] count, total, square, mul;

    static void times(int v, long f) {
        count[v] = count[v] * f % MOD;
        total[v] = total[v] * f % MOD;
        square[v] = square[v] * f % MOD;
        mul[v] = mul[v] * f % MOD;
    }

    // a[i] is the voice level. Return the sum of r*r over all 2^n choices, mod 1000000007.
    static long sumSquaredRecords(int n, int[] a) {
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        int m = 0;
        for (int i = 0; i < n; i++) if (m == 0 || sorted[m - 1] != sorted[i]) sorted[m++] = sorted[i];
        int levels = 0;
        while ((1 << levels) < m) levels++;
        int size = 1 << levels;
        count = new long[2 * size];
        total = new long[2 * size];
        square = new long[2 * size];
        mul = new long[2 * size];
        Arrays.fill(mul, 1);
        for (int voice : a) {
            int leaf = Arrays.binarySearch(sorted, 0, m, voice) + size;
            long c = 1, s = 0, q = 0;
            for (int shift = levels; shift > 0; shift--) {
                int node = leaf >> shift;
                if (mul[node] != 1) {
                    times(2 * node, mul[node]);
                    times(2 * node + 1, mul[node]);
                    mul[node] = 1;
                }
                int child = leaf >> (shift - 1);
                if ((child & 1) == 1) {
                    c += count[child - 1];
                    s += total[child - 1];
                    q += square[child - 1];
                } else {
                    times(child + 1, 2);
                }
            }
            count[leaf] = (2 * count[leaf] + c) % MOD;
            total[leaf] = (2 * total[leaf] + s + c) % MOD;
            square[leaf] = (2 * square[leaf] + q + 2 * s + c) % MOD;
            for (int node = leaf >> 1; node > 0; node >>= 1) {
                count[node] = (count[2 * node] + count[2 * node + 1]) % MOD;
                total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
                square[node] = (square[2 * node] + square[2 * node + 1]) % MOD;  // viz: up
            }
        }
        return square[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(sumSquaredRecords(n, a));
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

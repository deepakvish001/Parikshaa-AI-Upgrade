import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Return the largest total of (gcd of the bag - C) over all bags.
    static long bestScore(int n, int L, long C, int[] a) {
        int levels = 32 - Integer.numberOfLeadingZeros(n + 1);
        long[][] table = new long[levels][n + 1];
        int[] g = new int[64], first = new int[64], last = new int[64];
        int size = 0;
        for (int i = 0; i < n; i++) {
            int lowest = i - L + 1, kept = 0;
            for (int j = 0; j < size; j++) {
                if (last[j] < lowest) continue;
                int now = common(g[j], a[i]);
                if (kept > 0 && g[kept - 1] == now) {
                    last[kept - 1] = last[j];
                } else {
                    int from = Math.max(first[j], lowest), to = last[j];
                    g[kept] = now;
                    first[kept] = from;
                    last[kept] = to;
                    kept++;
                }
            }
            if (kept > 0 && g[kept - 1] == a[i]) {
                last[kept - 1] = i;
            } else {
                g[kept] = a[i];
                first[kept] = i;
                last[kept] = i;
                kept++;
            }
            size = kept;
            long top = Long.MIN_VALUE;
            for (int j = 0; j < size; j++) {
                int level = 31 - Integer.numberOfLeadingZeros(last[j] - first[j] + 1);
                long here = Math.max(table[level][last[j]], table[level][first[j] + (1 << level) - 1]) + g[j] - C;  // viz: group
                top = Math.max(top, here);
            }
            int end = i + 1;
            table[0][end] = top;  // viz: best
            for (int level = 1; (1 << level) <= end + 1; level++)
                table[level][end] = Math.max(table[level - 1][end], table[level - 1][end - (1 << (level - 1))]);
        }
        return table[0][n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        long C = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestScore(n, L, C, a));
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

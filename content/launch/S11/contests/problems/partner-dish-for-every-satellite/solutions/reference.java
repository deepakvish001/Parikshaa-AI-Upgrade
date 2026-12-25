import java.io.*;
import java.util.*;

public class Main {
    // w[0..m-1], a[0..n-1]. Return {score, count} for each satellite.
    static long[][] partners(int m, long[] w, int[] a) {
        int size = 1 << m;
        long[] best = new long[size];
        int[] ways = new int[size];
        Arrays.fill(best, -1000000000000000000L);
        for (int x : a) {
            best[x] = 0;
            ways[x]++;
        }
        for (int b = 0; b < m; b++) {
            int bit = 1 << b;
            for (int start = 0; start < size; start += 2 * bit) {
                for (int lo = start; lo < start + bit; lo++) {
                    int hi = lo + bit;
                    long v0 = best[lo], v1 = best[hi];
                    int c0 = ways[lo], c1 = ways[hi];
                    // the query does not want band b
                    if (v0 < v1) {
                        best[lo] = v1;
                        ways[lo] = c1;
                    } else if (v0 == v1) {
                        ways[lo] = c0 + c1;
                    }
                    // the query wants band b
                    long gain = v1 + w[b];
                    best[hi] = Math.max(gain, v0);  // viz: merge
                    ways[hi] = (gain >= v0 ? c1 : 0) + (v0 >= gain ? c0 : 0);
                }
            }
        }
        long[][] answer = new long[a.length][2];
        for (int i = 0; i < a.length; i++) {
            int want = size - 1 - a[i];
            long own = 0;
            for (int b = 0; b < m; b++)
                if ((a[i] >> b & 1) != 0) own += w[b];
            answer[i][0] = own + best[want];
            answer[i][1] = ways[want] - (best[want] == 0 ? 1 : 0);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] w = new long[m];
        for (int i = 0; i < m; i++) w[i] = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] row : partners(m, w, a)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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

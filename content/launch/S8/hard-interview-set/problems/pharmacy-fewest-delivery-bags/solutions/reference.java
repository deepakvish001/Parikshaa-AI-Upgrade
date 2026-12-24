import java.io.*;
import java.util.*;

public class Main {
    static int fewestBags(long[] weight, long cap, int[][] pairs) {
        int n = weight.length, full = 1 << n;
        int[] enemy = new int[n], best = new int[full];
        for (int[] p : pairs) {
            enemy[p[0] - 1] |= 1 << (p[1] - 1);
            enemy[p[1] - 1] |= 1 << (p[0] - 1);
        }
        long[] total = new long[full];
        boolean[] fits = new boolean[full];
        fits[0] = true;
        for (int s = 1; s < full; s++) {
            int low = Integer.numberOfTrailingZeros(s), rest = s & (s - 1);
            total[s] = total[rest] + weight[low];
            fits[s] = fits[rest] && total[s] <= cap && (enemy[low] & rest) == 0;
        }
        for (int s = 1; s < full; s++) {
            int low = s & -s, rest = s ^ low, found = n;
            for (int sub = rest;; sub = (sub - 1) & rest) {
                if (fits[sub | low]) found = Math.min(found, best[rest ^ sub] + 1);
                if (sub == 0) break;
            }
            best[s] = found;  // viz: set
        }
        return best[full - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long cap = in.nextLong();
        long[] weight = new long[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextLong();
        int[][] pairs = new int[m][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(fewestBags(weight, cap, pairs));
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

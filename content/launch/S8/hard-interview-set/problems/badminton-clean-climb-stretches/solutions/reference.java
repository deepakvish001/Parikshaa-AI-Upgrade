import java.io.*;
import java.util.*;

public class Main {
    static int upper(int[] a, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] <= x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    static long countClimbs(int[] r, int L) {
        int[] low = new int[r.length], high = new int[r.length];
        int lows = 0, highs = 0;
        long total = 0;
        for (int j = 0; j < r.length; j++) {
            while (highs > 0 && r[high[highs - 1]] < r[j]) highs--;
            int wall = highs == 0 ? -1 : high[highs - 1];
            while (lows > 0 && r[low[lows - 1]] >= r[j]) lows--;
            int found = Math.max(0, upper(low, lows, j - L + 1) - upper(low, lows, wall));
            total += found;  // viz: end
            low[lows++] = j;
            high[highs++] = j;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        System.out.println(countClimbs(r, L));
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

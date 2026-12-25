import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest number of minutes in which p patients can be moved.
    static long fewestMinutes(int m, long p, int[] c, int[] t) {
        int n = c.length;
        int quickest = t[0];
        for (int x : t) quickest = Math.min(quickest, x);
        long low = 1, high = p * quickest;
        long[] gains = new long[n];
        while (low < high) {
            long mid = low + (high - low) / 2;
            for (int i = 0; i < n; i++) gains[i] = Math.min(p, c[i] * (mid / t[i]));
            Arrays.sort(gains);
            long moved = 0;
            for (int i = n - m; i < n; i++) moved += gains[i];  // viz: try
            if (moved >= p) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long p = in.nextLong();
        int[] c = new int[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) {
            c[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        System.out.println(fewestMinutes(m, p, c, t));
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

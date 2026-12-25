import java.io.*;
import java.util.*;

public class Main {
    // Return the number of rides with a total divisible by k.
    static long countRides(long k, int[] c) {
        int n = c.length;
        long[] pre = new long[2 * n + 1];
        for (int j = 0; j < 2 * n; j++) pre[j + 1] = Math.floorMod(pre[j] + c[j % n], k);
        HashMap<Long, Integer> window = new HashMap<>();
        for (int j = 1; j <= n; j++) window.merge(pre[j], 1, Integer::sum);
        long rides = 0;
        for (int s = 0; s < n; s++) {
            rides += window.getOrDefault(pre[s], 0);  // viz: start
            window.merge(pre[s + 1], -1, Integer::sum);
            if (s + n + 1 <= 2 * n) window.merge(pre[s + n + 1], 1, Integer::sum);
        }
        return rides;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countRides(k, c));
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

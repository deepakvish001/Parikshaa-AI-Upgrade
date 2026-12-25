import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs from different lanes whose sum is a multiple of k.
    static long countPairs(int n, int k, int[] qty, int[] lane) {
        java.util.HashMap<Integer, Integer> every = new java.util.HashMap<>();
        java.util.HashMap<Long, Integer> own = new java.util.HashMap<>();
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            int r = qty[i] % k;
            int want = (k - r) % k;
            long base = (long) lane[i] << 32;
            pairs += every.getOrDefault(want, 0) - own.getOrDefault(base | want, 0);  // viz: order
            every.merge(r, 1, Integer::sum);
            own.merge(base | r, 1, Integer::sum);
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] qty = new int[n], lane = new int[n];
        for (int i = 0; i < n; i++) {
            qty[i] = in.nextInt();
            lane[i] = in.nextInt();
        }
        System.out.println(countPairs(n, k, qty, lane));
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

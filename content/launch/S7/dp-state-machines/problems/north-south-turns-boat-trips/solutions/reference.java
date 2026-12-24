import java.io.*;
import java.util.*;

public class Main {
    static long bestSeasonCatch(int n, int k, int[] north, int[] south) {
        long none = -1000000000000L;
        long[] home = new long[k + 1];
        long[] sea = new long[k + 1];
        Arrays.fill(home, none);
        Arrays.fill(sea, none);
        home[0] = 0;
        for (int i = 0; i < n; i++) {
            for (int j = k; j >= 1; j--) {
                long gain = j % 2 == 1 ? north[i] : south[i];
                long old = sea[j];
                sea[j] = Math.max(old, home[j - 1]) + gain;
                home[j] = Math.max(home[j], old);  // viz: trip
            }
        }
        long best = 0;
        for (int j = 0; j <= k; j++) best = Math.max(best, Math.max(home[j], sea[j]));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] north = new int[n];
        int[] south = new int[n];
        for (int i = 0; i < n; i++) north[i] = in.nextInt();
        for (int i = 0; i < n; i++) south[i] = in.nextInt();
        System.out.println(bestSeasonCatch(n, k, north, south));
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

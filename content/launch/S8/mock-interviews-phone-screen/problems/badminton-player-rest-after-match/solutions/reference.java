import java.io.*;
import java.util.*;

public class Main {
    // fee[i] and rest[i] belong to tournament i in date order. Return the largest total.
    static long bestEarning(int n, int[] fee, int[] rest) {
        long[] best = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int after = Math.min(n, i + 1 + rest[i]);
            long play = fee[i] + best[after];
            best[i] = Math.max(best[i + 1], play);  // viz: choose
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] fee = new int[n];
        int[] rest = new int[n];
        for (int i = 0; i < n; i++) fee[i] = in.nextInt();
        for (int i = 0; i < n; i++) rest[i] = in.nextInt();
        System.out.println(bestEarning(n, fee, rest));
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

import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] worth;

    static long solve(int[] counts) {
        if (counts.length == 1) return worth[counts[0]];  // viz: leaf
        int half = counts.length / 2;
        int[] low = Arrays.copyOfRange(counts, 0, half), high = Arrays.copyOfRange(counts, half, counts.length), both = new int[half];
        for (int i = 0; i < half; i++) both[i] = low[i] + high[i];
        long free = solve(both);
        return (free - solve(low) - solve(high)) % MOD;
    }

    // vats are masks below 2^k. Return the number of well shaded groups mod 1000000007.
    static long countPicks(int k, int[] vats) {
        worth = new long[vats.length + 1];
        for (int i = 1; i <= vats.length; i++) worth[i] = (2 * worth[i - 1] + 1) % MOD;
        int[] counts = new int[1 << k];
        for (int v : vats) counts[v]++;
        return (solve(counts) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), n = in.nextInt();
        int[] vats = new int[n];
        for (int i = 0; i < n; i++) vats[i] = in.nextInt();
        System.out.println(countPicks(k, vats));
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

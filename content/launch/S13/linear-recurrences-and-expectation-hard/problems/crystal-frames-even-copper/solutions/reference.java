import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // The sum over all frames of weight^(number of copper rods).
    static long weightedFrames(int n, int d, int[][] rods, long weight) {
        int size = n - 1, width = 2 * d + 1;  // the last atom is left out
        long[][] band = new long[n][width];  // band[r][j - r + d] is the entry (r, j)
        for (int[] rod : rods) {
            int u = rod[0] - 1, v = rod[1] - 1;
            long w = rod[2] == 1 ? weight : 1;
            band[u][d] = (band[u][d] + w) % MOD;
            band[v][d] = (band[v][d] + w) % MOD;
            if (v < size) {
                band[u][d + v - u] = (band[u][d + v - u] + MOD - w) % MOD;
                band[v][d + u - v] = (band[v][d + u - v] + MOD - w) % MOD;
            }
        }
        // rows that can still have a number in the current column, all cut to start there
        ArrayList<long[]> active = new ArrayList<>();
        for (int r = 0; r < Math.min(d, size); r++) active.add(Arrays.copyOfRange(band[r], d - r, d - r + width));
        long result = 1;
        for (int col = 0; col < size; col++) {
            if (col + d < size) active.add(band[col + d]);
            int at = 0;
            while (at < active.size() && active.get(at)[0] == 0) at++;
            if (at == active.size()) return 0;
            if (at > 0) {
                Collections.swap(active, 0, at);
                result = (MOD - result) % MOD;
            }
            long[] top = active.remove(0);
            long inverse = power(top[0], MOD - 2);
            for (long[] row : active) {
                long f = MOD - row[0] * inverse % MOD;
                for (int j = 1; j < width; j++) row[j - 1] = (row[j] + f * top[j]) % MOD;
                row[width - 1] = 0;
            }
            result = result * top[0] % MOD;  // viz: column
        }
        return result;
    }

    // rods[i] = {u, v, c}, c = 1 for copper. Return the count modulo MOD.
    static long evenCopperFrames(int n, int d, int[][] rods) {
        long all = weightedFrames(n, d, rods, 1), signedSum = weightedFrames(n, d, rods, MOD - 1);
        return (all + signedSum) % MOD * ((MOD + 1) / 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[][] rods = new int[m][3];
        for (int[] rod : rods) for (int i = 0; i < 3; i++) rod[i] = in.nextInt();
        System.out.println(evenCopperFrames(n, d, rods));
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

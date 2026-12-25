import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007;

    static int root(long x) {
        long r = (long) Math.sqrt((double) x);
        while (r * r > x) r--;
        while ((r + 1) * (r + 1) <= x) r++;
        return (int) r;
    }

    // Return the number of possible logs for a crystal of n grams, modulo MOD.
    static long countLogs(long n) {
        int top = root(n);
        int[] mu = new int[top + 1];
        Arrays.fill(mu, 1);
        boolean[] composite = new boolean[top + 1];
        for (int p = 2; p <= top; p++) {
            if (composite[p]) continue;
            for (int j = p; j <= top; j += p) {
                composite[j] = true;
                mu[j] = -mu[j];
            }
            for (long j = (long) p * p; j <= top; j += (long) p * p) mu[(int) j] = 0;
        }
        int size = (int) Math.min(n, (long) Math.pow(n, 0.62) + 1);
        int[] free = new int[size + 1];
        Arrays.fill(free, 1);
        free[0] = 0;
        for (int d = 2; d * d <= size; d++) {
            for (int j = d * d; j <= size; j += d * d) free[j] = 0;
        }
        int many = 0;
        int[] settings = new int[size + 1];
        for (int i = 2; i <= size; i++) {
            if (free[i] == 1) settings[many++] = i;
        }
        long[] exact = new long[size + 1];
        long[] logs = new long[size + 1];
        long[] clean = new long[size + 1];
        exact[1] = 1;
        for (int v = 1; v <= size / 2; v++) {
            exact[v] %= MOD;
            for (int z = 0; z < many && settings[z] <= size / v; z++) {
                exact[v * settings[z]] += exact[v];  // viz: grow
            }
        }
        for (int v = 1; v <= size; v++) {
            exact[v] %= MOD;
            logs[v] = (logs[v - 1] + exact[v]) % MOD;
            clean[v] = clean[v - 1] + free[v];
        }
        int far = (int) (n / size);
        long[] bigClean = new long[far + 1];
        long[] bigLogs = new long[far + 1];
        for (int j = 1; j <= far; j++) {
            long x = n / j;
            for (long d = 1; d * d <= x; d++) bigClean[j] += mu[(int) d] * (x / (d * d));
        }
        for (int j = far; j >= 1; j--) {
            long x = n / j;
            int s = root(x);
            long found = 1 + MOD - logs[s] * clean[s] % MOD;
            for (int z = 0; z < many && settings[z] <= s; z++) {
                long i = settings[z];
                found += j * i <= far ? bigLogs[(int) (j * i)] : logs[(int) (x / i)];
            }
            for (long v = 1; v <= s; v++) {
                long upto = j * v <= far ? bigClean[(int) (j * v)] : clean[(int) (x / v)];
                found += exact[(int) v] * upto % MOD;  // viz: join
            }
            bigLogs[j] = found % MOD;
        }
        return bigLogs[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countLogs(in.nextLong()));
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

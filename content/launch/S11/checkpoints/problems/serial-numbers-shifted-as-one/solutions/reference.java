import java.io.*;
import java.util.*;

public class Main {
    // p is the roster, t the log. Return {count, smallest start, counted from 1}.
    static int[] hiddenRoster(int m, int n, int[] p, int[] t) {
        final long mod = 2147483647L;
        Random random = new Random();
        long[][] power = new long[2][1000001];
        for (long[] row : power) {
            long z = 2 + (long) (random.nextDouble() * (mod - 3));
            row[0] = 1;
            for (int i = 1; i <= 1000000; i++) row[i] = row[i - 1] * z % mod;
        }
        long[] want = new long[2], have = new long[2];
        long target = 0, sum = 0;
        for (int v : p) {
            target += v;
            for (int k = 0; k < 2; k++) want[k] = (want[k] + power[k][v]) % mod;
        }
        int total = 0, first = 0;
        for (int i = 0; i < n; i++) {
            sum += t[i];
            for (int k = 0; k < 2; k++) have[k] = (have[k] + power[k][t[i]]) % mod;
            if (i >= m) {
                sum -= t[i - m];
                for (int k = 0; k < 2; k++) have[k] = (have[k] - power[k][t[i - m]] + mod) % mod;
            }
            if (i >= m - 1 && (sum - target) % m == 0) {
                int d = (int) ((sum - target) / m);
                boolean ok = true;  // viz: same
                for (int k = 0; k < 2; k++) {
                    if (d >= 0) ok = ok && have[k] == want[k] * power[k][d] % mod;
                    else ok = ok && have[k] * power[k][-d] % mod == want[k];
                }
                if (ok) {
                    total++;
                    if (first == 0) first = i - m + 2;
                }
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] p = new int[m], t = new int[n];
        for (int i = 0; i < m; i++) p[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[] answer = hiddenRoster(m, n, p, t);
        System.out.println(answer[0] + " " + answer[1]);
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

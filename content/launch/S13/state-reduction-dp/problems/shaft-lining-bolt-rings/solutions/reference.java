import java.io.*;
import java.util.*;

public class Main {
    // price[1..k], rock[1..n-1]; index 0 is not used
    static long leastLining(int n, int k, int[] price, int[] rock) {
        int[] primes = new int[k + 1];
        int known = 0;
        boolean[] crossed = new boolean[k + 1];
        for (int p = 2; p <= k; p++) {
            if (crossed[p]) continue;
            primes[known++] = p;
            for (long q = (long) p * p; q <= k; q += p) crossed[(int) q] = true;
        }
        long[][] best = new long[k + 1][];
        for (int size = k; size >= 1; size--) {
            int parts = n / size;
            long[] row = new long[parts + 1];  // row[t]: the lowest t * size metres, all lengths multiples of size
            Arrays.fill(row, Long.MAX_VALUE / 4);
            for (int i = 0; i < known && (long) primes[i] * size <= k; i++) {
                int p = primes[i];
                long[] from = best[p * size];
                for (int t = 1; t * p <= parts; t++) row[t * p] = Math.min(row[t * p], from[t]);
            }
            row[1] = Math.min(row[1], price[size]);
            for (int t = 2; t <= parts; t++) {
                row[t] = Math.min(row[t], price[size] + rock[n - (t - 1) * size] + row[t - 1]);
            }
            best[size] = row;  // viz: size
        }
        return best[1][n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] price = new int[k + 1], rock = new int[n + 1];
        for (int i = 1; i <= k; i++) price[i] = in.nextInt();
        for (int i = 1; i < n; i++) rock[i] = in.nextInt();
        System.out.println(leastLining(n, k, price, rock));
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

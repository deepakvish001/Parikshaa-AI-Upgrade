import java.io.*;
import java.util.*;

public class Main {
    static long countEchoPairs(int[] codes) {
        int n = codes.length;
        final int TOP = 100001;
        int[] mu = new int[TOP], count = new int[TOP], size = new int[TOP];
        int[][] divisors = new int[TOP][64];
        mu[1] = 1;
        for (int d = 1; d < TOP; d++) {
            for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
            if (mu[d] != 0)
                for (int x = d; x < TOP; x += d) divisors[x][size[x]++] = d;
        }
        long total = 0;
        int[] group = new int[n];
        for (int g = 1; g <= n; g++) {
            int limit = n / g;
            int[] value = new int[limit + 1];
            int members = 0;
            for (int k = 1; k <= limit; k++)
                if (codes[k * g - 1] % g == 0) {
                    value[k] = codes[k * g - 1] / g;
                    members++;
                }
            if (members < 2) continue;
            for (int d = 1; d <= limit; d++) {
                if (mu[d] == 0) continue;
                int len = 0;
                for (int k = d; k <= limit; k += d)
                    if (value[k] != 0) group[len++] = value[k];
                if (len < 2) continue;
                long pairs = 0;
                for (int i = 0; i < len; i++) {
                    int v = group[i];
                    for (int j = 0; j < size[v]; j++) {
                        int e = divisors[v][j];
                        pairs += (long) mu[e] * count[e];
                        count[e]++;  // viz: put
                    }
                }
                total += mu[d] * pairs;
                for (int i = 0; i < len; i++) {
                    int v = group[i];
                    for (int j = 0; j < size[v]; j++) count[divisors[v][j]] = 0;
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] codes = new int[n];
        for (int i = 0; i < n; i++) codes[i] = in.nextInt();
        System.out.println(countEchoPairs(codes));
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

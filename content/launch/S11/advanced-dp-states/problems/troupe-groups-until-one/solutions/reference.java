import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] cnt = new int[41];
    static long[] salt = new long[41];
    static HashMap<Long, Double> memo = new HashMap<>();
    static double solve(int groups, long key) {
        if (groups == 1) return 0.0;
        Double seen = memo.get(key);
        if (seen != null) return seen;
        int useful = n * n;
        for (int s = 1; s <= n; s++) useful -= cnt[s] * s * s;
        useful /= 2;
        double later = 0.0;
        for (int x = 1; x <= n; x++) {
            if (cnt[x] == 0) continue;
            for (int y = x; x + y <= n; y++) {
                long ways = x == y ? cnt[x] * (cnt[x] - 1) / 2 : cnt[x] * cnt[y];
                if (ways == 0) continue;
                cnt[x]--; cnt[y]--; cnt[x + y]++;
                later += (double) (ways * x * y) * solve(groups - 1, key - salt[x] - salt[y] + salt[x + y]);  // viz: merge
                cnt[x]++; cnt[y]++; cnt[x + y]--;
            }
        }
        double result = (n * (n - 1) / 2 + later) / useful;  // viz: done
        memo.put(key, result);
        return result;
    }

    static double expectedEvenings(int[] sizes) {
        Random random = new Random(12345);
        long key = 0;
        for (int s = 1; s <= 40; s++) salt[s] = random.nextLong();
        for (int s : sizes) { n += s; cnt[s]++; key += salt[s]; }
        return solve(sizes.length, key);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] sizes = new int[k];
        for (int i = 0; i < k; i++) sizes[i] = in.nextInt();
        System.out.printf("%.9f%n", expectedEvenings(sizes));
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

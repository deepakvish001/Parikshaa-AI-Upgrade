import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        return result;
    }

    static long countPlantings(int n, int k, int[][] beds) {
        long other = k - 1;
        if (beds.length == 0) return (power(other, n) + (n % 2 == 0 ? other : MOD - other)) % MOD;
        Arrays.sort(beds, (a, b) -> Integer.compare(a[0], b[0]));
        long share = power(k, MOD - 2), total = 1;
        int m = beds.length;
        for (int i = 0; i < m; i++) {
            int p = beds[i][0], c = beds[i][1];
            int q = beds[(i + 1) % m][0], d = beds[(i + 1) % m][1];
            long gap = ((long) q - p - 1 + n) % n;
            long sign = (gap + 1) % 2 == 0 ? 1 : -1;
            long extra = c == d ? sign * other : -sign;
            long ways = (power(other, gap + 1) + extra + MOD) % MOD * share % MOD;
            total = total * ways % MOD;  // viz: gap
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[][] beds = new int[m][2];
        for (int[] b : beds) {
            b[0] = in.nextInt();
            b[1] = in.nextInt();
        }
        System.out.println(countPlantings(n, k, beds));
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

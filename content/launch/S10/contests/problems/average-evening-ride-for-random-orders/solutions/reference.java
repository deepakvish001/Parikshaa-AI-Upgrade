import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long exp) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }

    // Place i (2..n) is joined to parent[i] by a road of length[i]. Return the value modulo MOD.
    static long eveningRide(int n, long k, int[] parent, long[] length) {
        long[] size = new long[n + 1], depth = new long[n + 1];
        Arrays.fill(size, 1);
        for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
        long share = power(n, MOD - 2);
        long roads = 0;
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[parent[i]] + length[i];
            long needed = (1 - power((n - size[i]) * share % MOD, k) + MOD) % MOD;
            roads = (roads + length[i] * needed) % MOD;  // viz: road
        }
        Arrays.sort(depth, 1, n + 1);
        long farthest = 0, below = 0;
        for (int count = 1; count <= n; count++) {
            long here = power(count * share % MOD, k);
            farthest = (farthest + depth[count] % MOD * ((here - below + MOD) % MOD)) % MOD;  // viz: far
            below = here;
        }
        return (2 * roads - farthest + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] parent = new int[n + 1];
        long[] length = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextLong();
        }
        System.out.println(eveningRide(n, k, parent, length));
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

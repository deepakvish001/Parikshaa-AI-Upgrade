import java.io.*;
import java.util.*;

public class Main {
    static long[][] basis;

    static boolean add(long[] v, int n) {
        for (int b = n - 1; b >= 0; b--) {
            if ((v[b >> 6] >>> (b & 63) & 1) == 0) continue;
            if (basis[b] == null) {
                basis[b] = v;
                return true;
            }
            for (int w = 0; w <= b >> 6; w++) v[w] ^= basis[b][w];
        }
        return false;
    }

    // checks[k].charAt(i) is '1' when check k names dowel i. Return {dowels cut, total price}.
    static long[] cheapestInspection(int n, String[] checks, int[] cost) {
        basis = new long[n][];
        int words = (n + 63) / 64;
        for (String s : checks) {
            long[] v = new long[words];
            for (int i = 0; i < n; i++)
                if (s.charAt(i) == '1') v[i >> 6] |= 1L << (i & 63);
            add(v, n);  // viz: check
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(cost[x], cost[y]));
        long used = 0, total = 0;
        for (int i : order) {
            long[] v = new long[words];
            v[i >> 6] |= 1L << (i & 63);
            if (add(v, n)) {
                used++;
                total += cost[i];
            }
            long now = used;  // viz: cut
        }
        return new long[] {used, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] cost = new int[n];
        for (int i = 0; i < n; i++) cost[i] = in.nextInt();
        String[] checks = new String[m];
        for (int k = 0; k < m; k++) checks[k] = in.next();
        long[] answer = cheapestInspection(n, checks, cost);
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

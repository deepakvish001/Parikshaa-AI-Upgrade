import java.io.*;
import java.util.*;

public class Main {
    static int[] kthPlan(int n, int[][] tracks, long k) {
        int[] near = new int[n];
        for (int[] t : tracks) {
            near[t[0] - 1] |= 1 << (t[1] - 1);
            near[t[1] - 1] |= 1 << (t[0] - 1);
        }
        int size = 1 << n;
        int[] reach = new int[size];
        for (int mask = 1; mask < size; mask++) reach[mask] = reach[mask & (mask - 1)] | near[Integer.numberOfTrailingZeros(mask)];
        long[] ways = new long[size];
        ways[size - 1] = 1;
        for (int mask = size - 3; mask > 0; mask -= 2) {
            long total = 0;
            for (int rest = reach[mask] & ~mask; rest != 0; rest &= rest - 1) total += ways[mask | (rest & -rest)];
            ways[mask] = total;  // viz: ways
        }
        if (k > ways[1]) return new int[0];
        int mask = 1;
        int[] plan = new int[n - 1];
        for (int month = 0; month < n - 1; month++) {
            int rest = reach[mask] & ~mask;
            while (k > ways[mask | (rest & -rest)]) {
                k -= ways[mask | (rest & -rest)];
                rest &= rest - 1;
            }
            mask |= rest & -rest;  // viz: pick
            plan[month] = Integer.numberOfTrailingZeros(rest) + 1;
        }
        return plan;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long k = in.nextLong();
        int[][] tracks = new int[m][2];
        for (int[] t : tracks) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        int[] plan = kthPlan(n, tracks, k);
        if (plan.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int v : plan) out.append(v).append(' ');
            System.out.println(out.toString().trim());
        }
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

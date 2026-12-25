import java.io.*;
import java.util.*;

public class Main {
    static long tankerCost(int[] lo, int[] hi, int[] g) {
        int n = lo.length;
        long low = 0, high = 0;
        for (int i = 0; i < n; i++) {
            low += lo[i];
            high += hi[i];
        }
        if (low > 0 || high < 0) return -1;
        long huge = 1000000000000L;
        PriorityQueue<long[]> left = new PriorityQueue<>((p, q) -> Long.compare(q[0], p[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        left.add(new long[] {0, huge});
        right.add(new long[] {0, huge});
        long al = 0, ar = 0, best = 0;
        for (int i = 0; i < n; i++) {
            al += lo[i];
            ar += hi[i];
            if (i == n - 1) break;
            long road = g[i];
            left.add(new long[] {-al, road});
            while (road > 0) {
                long[] top = left.peek();
                long x = top[0] + al, take = Math.min(top[1], road);
                best += take * x;  // viz: move
                road -= take;
                top[1] -= take;
                if (top[1] == 0) left.poll();
                right.add(new long[] {x - ar, take});
            }
            road = g[i];
            right.add(new long[] {-ar, road});
            while (road > 0) {
                long[] top = right.peek();
                long x = top[0] + ar, take = Math.min(top[1], road);
                best -= take * x;  // viz: back
                road -= take;
                top[1] -= take;
                if (top[1] == 0) right.poll();
                left.add(new long[] {x - al, take});
            }
        }
        for (long[] e : left) best += e[1] * Math.max(0, e[0] + al);
        for (long[] e : right) best += e[1] * Math.max(0, -(e[0] + ar));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] lo = new int[n], hi = new int[n], g = new int[n - 1];
        for (int i = 0; i < n; i++) lo[i] = in.nextInt();
        for (int i = 0; i < n; i++) hi[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) g[i] = in.nextInt();
        System.out.println(tankerCost(lo, hi, g));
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

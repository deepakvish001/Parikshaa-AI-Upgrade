import java.io.*;
import java.util.*;

public class Main {
    // Arrays are indexed 1..n; par and road are used from 2. Return {p, q}.
    static long[] bestCooperative(int n, int fee, int[] crates, int[] staff, int[] par, int[] road) {
        long p = 0, q = 1;
        long[] value = new long[n + 1], got = new long[n + 1], cost = new long[n + 1];
        while (true) {
            for (int i = 1; i <= n; i++) {
                value[i] = q * crates[i] - p * staff[i];
                got[i] = crates[i];
                cost[i] = staff[i];
            }
            long best = Long.MIN_VALUE;
            int at = 0;
            for (int v = n; v >= 1; v--) {
                if (value[v] > best) {
                    best = value[v]; at = v;  // viz: top
                }
                if (v > 1) {
                    long gain = value[v] - p * road[v];
                    if (gain > 0 && q * crates[v] - p * (staff[v] + road[v]) > 0) {
                        int u = par[v];
                        value[u] += gain;  // viz: join
                        got[u] += got[v];
                        cost[u] += cost[v] + road[v];
                    }
                }
            }
            if (best - p * fee <= 0) return new long[] {p, q};
            long a = got[at], b = cost[at] + fee;
            long x = a, y = b;
            while (y != 0) {
                long r = x % y;
                x = y;
                y = r;
            }
            p = a / x;
            q = b / x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), fee = in.nextInt();
        int[] crates = new int[n + 1], staff = new int[n + 1], par = new int[n + 1], road = new int[n + 1];
        for (int i = 1; i <= n; i++) crates[i] = in.nextInt();
        for (int i = 1; i <= n; i++) staff[i] = in.nextInt();
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        for (int i = 2; i <= n; i++) road[i] = in.nextInt();
        long[] answer = bestCooperative(n, fee, crates, staff, par, road);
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

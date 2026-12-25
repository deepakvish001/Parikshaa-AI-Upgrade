import java.io.*;
import java.util.*;

public class Main {
    static final long BASE = 1 << 16;  // one number holds (value, belts): value * BASE + belts

    static long solve(int n, long price, int[] up, int[] sockets, int[] tonnes, int[] start, int[] filled, long[] gains) {
        Arrays.fill(filled, 0);
        long total = 0;
        for (int v = n; v >= 1; v--) {
            int room = sockets[v], many = filled[v], from = start[v];
            if (room == 0) continue;
            if (many >= room) Arrays.sort(gains, from, from + many);
            long held = 0, whole = 0;
            for (int j = 0; j < many && j < room; j++) {
                long gain = gains[from + many - 1 - j];
                whole += gain;
                if (j < room - 1) held += gain;
            }
            total += whole;
            if (v > 1) {
                long gain = (tonnes[v] - price) * BASE + 1 + held - whole;
                int p = up[v];
                if (gain > 0) gains[start[p] + filled[p]++] = gain;
            }
        }
        return total;
    }

    // up[i] and tonnes[i] for i = 2..n, sockets[i] for i = 1..n. Return the most tonnes or -1.
    static long mostCoal(int n, int k, int[] up, int[] sockets, int[] tonnes) {
        int[] start = new int[n + 2], filled = new int[n + 2];
        for (int v = 2; v <= n; v++) start[up[v] + 1]++;
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        long[] gains = new long[n + 1];
        long low = -1, high = 1;
        for (int v = 2; v <= n; v++) {
            low -= tonnes[v];
            high = Math.max(high, tonnes[v] + 1L);
        }
        long best = solve(n, low, up, sockets, tonnes, start, filled, gains);
        if (best % BASE < k) return -1;
        low = 0;
        best = solve(n, low, up, sockets, tonnes, start, filled, gains);
        if (best % BASE < k) return best / BASE;
        while (high - low > 1) {
            long price = low + (high - low) / 2;
            long now = solve(n, price, up, sockets, tonnes, start, filled, gains);  // viz: try
            if (now % BASE >= k) {
                low = price;
                best = now;
            } else {
                high = price;
            }
        }
        return best / BASE + low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] sockets = new int[n + 1], up = new int[n + 1], tonnes = new int[n + 1];
        for (int i = 1; i <= n; i++) sockets[i] = in.nextInt();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        for (int i = 2; i <= n; i++) tonnes[i] = in.nextInt();
        System.out.println(mostCoal(n, k, up, sockets, tonnes));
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

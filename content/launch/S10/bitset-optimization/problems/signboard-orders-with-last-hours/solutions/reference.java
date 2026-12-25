import java.io.*;
import java.util.*;

public class Main {
    static int busiestHours(int[] t, int[] d) {
        int n = t.length;
        int[][] orders = new int[n][];
        for (int i = 0; i < n; i++) orders[i] = new int[] {d[i], t[i]};
        Arrays.sort(orders, (a, b) -> a[0] - b[0]);
        long[] reach = new long[1000000 / 64 + 2];
        reach[0] = 1L;
        for (int[] order : orders) {
            int s = order[1], room = order[0] - s;
            if (room < 0) continue;
            int q = s / 64, r = s % 64, cut = room / 64;
            long keep = -1L >>> (63 - room % 64);
            for (int w = order[0] / 64; w >= q; w--) {
                int from = w - q;
                long v = 0;
                if (from <= cut) v = (from == cut ? reach[from] & keep : reach[from]) << r;
                if (r > 0 && from > 0 && from - 1 <= cut) {
                    long low = from - 1 == cut ? reach[from - 1] & keep : reach[from - 1];
                    v |= low >>> (64 - r);
                }
                reach[w] |= v;  // viz: order
            }
        }
        int best = 1000000;
        while ((reach[best / 64] >>> (best % 64) & 1) == 0) best--;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(busiestHours(t, d));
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

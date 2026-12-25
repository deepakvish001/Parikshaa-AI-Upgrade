import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest cost, or -1 if it is above limit.
    static int matchCost(byte[] a, byte[] b, int change, int open, int step, int limit) {
        int n = a.length, m = b.length;
        int width = Math.max(0, (limit - open) / step);
        if (Math.abs(n - m) > width) return -1;
        int mid = width + 1, cells = 2 * width + 3, goal = mid + n - m;
        // [cost][mid + d]: furthest position in A with d = i - j, -1 for none
        int[][] all = new int[limit + 1][cells], inA = new int[limit + 1][cells], inB = new int[limit + 1][cells];
        for (int c = 0; c <= limit; c++) {
            Arrays.fill(inA[c], -1);
            Arrays.fill(inB[c], -1);
            if (c == 0) Arrays.fill(all[0], -1);
            else System.arraycopy(all[c - 1], 0, all[c], 0, cells);
            int[] row = all[c];
            int reach = Math.min(width, Math.max(0, c - open) / step);
            for (int at = mid - reach; at <= mid + reach; at++) {
                int d = at - mid, old = row[at], far = c == 0 ? 0 : old;
                if (c >= change) {
                    int x = all[c - change][at];
                    if (x >= 0 && x >= far && x < n && x - d < m) far = x + 1;
                }
                if (c >= open + step) {
                    int[] fresh = all[c - open - step];
                    int x = Math.max(fresh[at - 1], inA[c - step][at - 1]);
                    if (x >= 0 && x < n) {
                        inA[c][at] = x + 1;
                        far = Math.max(far, x + 1);
                    }
                    x = Math.max(fresh[at + 1], inB[c - step][at + 1]);
                    if (x >= 0 && x - d <= m) {
                        inB[c][at] = x;
                        far = Math.max(far, x);
                    }
                }
                if (far > old) {
                    int same = Arrays.mismatch(a, far, n, b, far - d, m);
                    row[at] = same < 0 ? n : far + same;
                }
            }
            int end = row[goal];  // viz: level
            if (end == n) return c;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        in.nextInt();
        int change = in.nextInt(), open = in.nextInt(), step = in.nextInt(), limit = in.nextInt();
        byte[] a = in.next().getBytes(), b = in.next().getBytes();
        System.out.println(matchCost(a, b, change, open, step, limit));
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

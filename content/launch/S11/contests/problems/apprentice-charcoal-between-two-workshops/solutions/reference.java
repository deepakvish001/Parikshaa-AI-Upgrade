import java.io.*;
import java.util.*;

public class Main {
    static int atLeast(long[] sorted, int length, long need) {
        int lo = 0, hi = length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < need) lo = mid + 1;
            else hi = mid;
        }
        return length - lo;
    }

    // Each lane is {a, b, c}. Return the number of good ordered pairs.
    static long goodTrips(int n, long h, int[][] lanes) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], weight = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int[] l : lanes) {
            to[edges] = l[1];
            weight[edges] = l[2];
            next[edges] = head[l[0]];
            head[l[0]] = edges++;
            to[edges] = l[0];
            weight[edges] = l[2];
            next[edges] = head[l[1]];
            head[l[1]] = edges++;
        }
        boolean[] gone = new boolean[n + 1];
        int[] size = new int[n + 1], todo = new int[n + 1], order = new int[n], from = new int[n + 1];
        int[] at = new int[n], par = new int[n];
        long[] sum = new long[n], low = new long[n], high = new long[n];
        long[] everyLow = new long[n + 1], firsts = new long[n + 1], lows = new long[n];
        int waiting = 0;
        todo[waiting++] = 1;
        long total = 0;
        while (waiting > 0) {
            int start = todo[--waiting];
            order[0] = start;
            from[start] = 0;
            int whole = 1;
            for (int i = 0; i < whole; i++) {
                int v = order[i];
                for (int e = head[v]; e >= 0; e = next[e]) {
                    int u = to[e];
                    if (u != from[v] && !gone[u]) {
                        from[u] = v;
                        order[whole++] = u;
                    }
                }
            }
            for (int i = 0; i < whole; i++) size[order[i]] = 1;
            for (int i = whole - 1; i > 0; i--) size[from[order[i]]] += size[order[i]];
            int centre = 0;
            for (int i = 0; i < whole; i++)
                if (size[order[i]] * 2 >= whole) centre = order[i];
            gone[centre] = true;
            int all = 0, good = 0;
            everyLow[all++] = 0;
            for (int f = head[centre]; f >= 0; f = next[f]) {
                int child = to[f];
                if (gone[child]) continue;
                todo[waiting++] = child;
                at[0] = child;
                par[0] = centre;
                sum[0] = weight[f];
                low[0] = Math.min(0, weight[f]);
                high[0] = Math.max(0, weight[f]);
                int found = 1;
                for (int i = 0; i < found; i++) {
                    int v = at[i];
                    for (int e = head[v]; e >= 0; e = next[e]) {
                        int u = to[e];
                        if (u != par[i] && !gone[u]) {
                            long t = sum[i] + weight[e];
                            at[found] = u;
                            par[found] = v;
                            sum[found] = t;
                            low[found] = Math.min(low[i], t);
                            high[found] = Math.max(high[i], t);
                            found++;
                        }
                    }
                }
                System.arraycopy(low, 0, lows, 0, found);
                Arrays.sort(lows, 0, found);
                for (int i = 0; i < found; i++) {
                    everyLow[all++] = lows[i];
                    if (h + sum[i] - high[i] >= 0) {
                        firsts[good++] = -h - sum[i];
                        total -= atLeast(lows, found, -h - sum[i]);
                    }
                }
            }
            Arrays.sort(everyLow, 0, all);
            for (int i = 0; i < good; i++) total += atLeast(everyLow, all, firsts[i]);
            total += atLeast(everyLow, all, -h) - 1;  // viz: centre
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long h = in.nextLong();
        int[][] lanes = new int[n - 1][3];
        for (int i = 0; i < n - 1; i++)
            for (int k = 0; k < 3; k++) lanes[i][k] = in.nextInt();
        System.out.println(goodTrips(n, h, lanes));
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

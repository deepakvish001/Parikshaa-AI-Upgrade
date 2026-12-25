import java.io.*;
import java.util.*;

public class Main {
    // d[i] and v[i] belong to boat i, 0-indexed. Return the borders.
    static int[] lowestBids(int n, int[] d, int[] v) {
        int[] cap = new int[n], freeNight = new int[n + 1], count = new int[n + 1], low = new int[n + 1];
        boolean[] taken = new boolean[n];
        long[] order = new long[n];
        for (int i = 0; i < n; i++) {
            cap[i] = Math.min(d[i], n);
            order[i] = (long) (1000000000 - v[i]) * 131072 + i;
        }
        Arrays.sort(order);
        for (int t = 0; t <= n; t++) freeNight[t] = t;
        Arrays.fill(low, Integer.MAX_VALUE);
        for (long key : order) {
            int i = (int) (key % 131072);
            int night = cap[i];
            while (freeNight[night] != night) {
                freeNight[night] = freeNight[freeNight[night]];
                night = freeNight[night];
            }
            if (night > 0) {
                freeNight[night] = night - 1;
                taken[i] = true;  // viz: take
                count[cap[i]]++;
                low[cap[i]] = v[i];
            }
        }
        int[] cheapest = new int[n + 1], firstFull = new int[n + 1], reach = new int[n + 1], result = new int[n];
        boolean[] full = new boolean[n + 1];
        int seen = 0, small = Integer.MAX_VALUE;
        for (int t = 1; t <= n; t++) {
            seen += count[t];
            small = Math.min(small, low[t]);
            full[t] = seen == t;
            cheapest[t] = small;
        }
        int nearest = 0;
        for (int t = n; t > 0; t--) {
            if (full[t]) nearest = t;
            firstFull[t] = nearest;
        }
        for (int i = 0; i < n; i++)
            if (!taken[i]) reach[firstFull[cap[i]]] = Math.max(reach[firstFull[cap[i]]], v[i]);
        for (int t = n - 1; t > 0; t--) reach[t] = Math.max(reach[t], reach[t + 1]);
        for (int i = 0; i < n; i++) {
            if (taken[i])
                result[i] = reach[cap[i]];  // viz: kept
            else
                result[i] = cheapest[firstFull[cap[i]]];  // viz: left
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : lowestBids(n, d, v)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

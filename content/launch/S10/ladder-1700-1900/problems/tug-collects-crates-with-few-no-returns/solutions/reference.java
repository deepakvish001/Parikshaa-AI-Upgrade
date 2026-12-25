import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of crates, or -1. Taxiway i goes from a[i] to b[i].
    static long mostCrates(int n, int k, long[] crates, int[] runways, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[m], ptr = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
        }
        for (int i = 0; i <= n; i++) ptr[i] = head[i];
        boolean[] has = new boolean[n + 1];
        for (int x : runways) has[x] = true;
        int[] disc = new int[n + 1], low = new int[n + 1], block = new int[n + 1];
        int[] held = new int[n], st = new int[n], members = new int[n];
        Arrays.fill(block, -1);
        long[][] best = new long[n][];
        long none = -(1L << 60);
        int clock = 0, count = 0, top = 0, kept = 0;
        for (int start = 1; start <= n; start++) {
            if (disc[start] != 0) continue;
            disc[start] = low[start] = ++clock;
            held[kept++] = start;
            st[top++] = start;
            while (top > 0) {
                int u = st[top - 1], e = ptr[u];
                if (e >= 0) {
                    ptr[u] = next[e];
                    int v = b[e];
                    if (disc[v] == 0) {
                        disc[v] = low[v] = ++clock;
                        held[kept++] = v;
                        st[top++] = v;
                    } else if (block[v] < 0) low[u] = Math.min(low[u], disc[v]);
                    continue;
                }
                top--;
                if (top > 0) low[st[top - 1]] = Math.min(low[st[top - 1]], low[u]);
                if (low[u] != disc[u]) continue;
                int size = 0;
                while (true) {
                    int x = held[--kept];
                    block[x] = count;
                    members[size++] = x;
                    if (x == u) break;
                }
                long gain = 0, end = none;
                for (int i = 0; i < size; i++) {
                    gain += crates[members[i] - 1];
                    if (has[members[i]]) end = 0;
                }
                long[] row = new long[k + 1];
                Arrays.fill(row, end);
                for (int i = 0; i < size; i++)
                    for (int f = head[members[i]]; f >= 0; f = next[f])
                        if (block[b[f]] != count)
                            for (int j = 1; j <= k; j++) row[j] = Math.max(row[j], best[block[b[f]]][j - 1]);
                for (int j = 0; j <= k; j++) row[j] += gain;
                best[count++] = row;  // viz: block
            }
        }
        return Math.max(best[block[1]][k], -1L);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), r = in.nextInt();
        long[] crates = new long[n];
        for (int i = 0; i < n; i++) crates[i] = in.nextLong();
        int[] runways = new int[r];
        for (int i = 0; i < r; i++) runways[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(mostCrates(n, k, crates, runways, a, b));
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

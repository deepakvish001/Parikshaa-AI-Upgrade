import java.io.*;
import java.util.*;

public class Main {
    static int[] key, left, right, rank;
    static long[] cnt;

    static int meld(int x, int y) {
        if (x == 0) return y;
        if (y == 0) return x;
        if (key[y] > key[x]) { int t = x; x = y; y = t; }
        right[x] = meld(right[x], y);
        if (rank[left[x]] < rank[right[x]]) { int t = left[x]; left[x] = right[x]; right[x] = t; }
        rank[x] = rank[right[x]] + 1;
        return x;
    }

    // arrays are indexed 1..n. Return the number of letters sorted.
    static long mostSorted(int n, int[] parent, long[] a, long[] c, int[] k) {
        key = new int[n + 1];
        left = new int[n + 1];
        right = new int[n + 1];
        rank = new int[n + 1];
        cnt = new long[n + 1];
        int[] depth = new int[n + 1];
        for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
        int[] root = new int[n + 1];
        long total = 0;
        for (int u = n; u >= 1; u--) {
            int heap = root[u];
            if (a[u] > 0) {
                key[u] = Math.max(0, depth[u] - k[u]);
                cnt[u] = a[u];
                rank[u] = 1;
                heap = meld(heap, u);
            }
            long room = c[u];
            while (heap != 0 && room > 0) {
                long used = Math.min(room, cnt[heap]);
                room -= used;
                total += used;
                cnt[heap] -= used;  // viz: part
                if (cnt[heap] == 0) heap = meld(left[heap], right[heap]);
            }
            while (heap != 0 && key[heap] >= depth[u]) heap = meld(left[heap], right[heap]);  // viz: drop
            if (parent[u] != 0) root[parent[u]] = meld(root[parent[u]], heap);  // viz: merge
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], k = new int[n + 1];
        long[] a = new long[n + 1], c = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            parent[i] = in.nextInt();
            a[i] = in.nextLong();
            c[i] = in.nextLong();
            k[i] = in.nextInt();
        }
        System.out.println(mostSorted(n, parent, a, c, k));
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

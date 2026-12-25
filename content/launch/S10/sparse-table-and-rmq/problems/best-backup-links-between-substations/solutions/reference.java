import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total worth of exactly k different links.
    static long bestLinks(int[] a, int d, int c, int k) {
        int n = a.length;
        long[] tail = new long[n];
        int[][] table = new int[16][];
        table[0] = new int[n];
        for (int j = 0; j < n; j++) {
            tail[j] = a[j] - (long) c * j;
            table[0][j] = j;
        }
        for (int level = 1; (1 << level) <= n; level++) {
            table[level] = new int[n - (1 << level) + 1];
            for (int i = 0; i < table[level].length; i++) {
                int x = table[level - 1][i], y = table[level - 1][i + (1 << (level - 1))];
                table[level][i] = tail[x] >= tail[y] ? x : y;
            }
        }
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(q[0], p[0]));
        for (int i = 0; i + 1 < n; i++) heap.add(entry(a, c, tail, table, i, i + 1, Math.min(n - 1, i + d)));  // viz: start
        long total = 0;
        while (k-- > 0) {
            long[] top = heap.poll();
            total += top[0];  // viz: take
            int i = (int) top[1], lo = (int) top[2], hi = (int) top[3], m = (int) top[4];
            if (lo < m) heap.add(entry(a, c, tail, table, i, lo, m - 1));
            if (m < hi) heap.add(entry(a, c, tail, table, i, m + 1, hi));
        }
        return total;
    }

    static long[] entry(int[] a, int c, long[] tail, int[][] table, int i, int lo, int hi) {
        int level = 31 - Integer.numberOfLeadingZeros(hi - lo + 1);
        int x = table[level][lo], y = table[level][hi - (1 << level) + 1];
        int m = tail[x] >= tail[y] ? x : y;
        return new long[] {a[i] + (long) c * i + tail[m], i, lo, hi, m};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestLinks(a, d, c, k));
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

import java.io.*;
import java.util.*;

public class Main {
    static long[] cheapestTrips(int K, int lo, int hi, long[] a, long[] b) {
        int n = a.length;
        int[][] table = new int[17][];
        table[0] = new int[n];
        for (int i = 0; i < n; i++) table[0][i] = i;
        for (int level = 1; (1 << level) <= n; level++) {
            int half = 1 << (level - 1);
            table[level] = new int[n - 2 * half + 1];
            for (int i = 0; i < table[level].length; i++) {
                int x = table[level - 1][i], y = table[level - 1][i + half];
                table[level][i] = b[x] <= b[y] ? x : y;
            }
        }
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int i = 0; i < n; i++) offer(heap, table, a, b, i, i + lo, Math.min(n - 1, i + hi));
        long[] prices = new long[K];
        int size = 0;
        while (!heap.isEmpty() && size < K) {
            long[] top = heap.poll();
            int i = (int) top[1], j = (int) top[2];
            prices[size++] = top[0];  // viz: take
            offer(heap, table, a, b, i, (int) top[3], j - 1);
            offer(heap, table, a, b, i, j + 1, (int) top[4]);
        }
        return size == 0 ? new long[] {-1} : Arrays.copyOf(prices, size);
    }

    static void offer(PriorityQueue<long[]> heap, int[][] table, long[] a, long[] b, int i, int left, int right) {
        if (left > right) return;
        int level = 31 - Integer.numberOfLeadingZeros(right - left + 1);
        int x = table[level][left], y = table[level][right - (1 << level) + 1];
        int j = b[x] <= b[y] ? x : y;
        heap.add(new long[] {a[i] + b[j], i, j, left, right});
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : cheapestTrips(K, lo, hi, a, b)) out.append(x).append(' ');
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

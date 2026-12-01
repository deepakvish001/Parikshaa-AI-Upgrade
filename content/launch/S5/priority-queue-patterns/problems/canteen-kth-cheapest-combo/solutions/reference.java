import java.io.*;
import java.util.*;

public class Main {
    // Row i is the sorted list a[i] + b[0], a[i] + b[1], ... The heap holds one entry per row:
    // {price, i, j}. Only the first min(n, k) rows can matter. Long.compare, never a subtraction.
    static long kthCheapest(long[] a, long[] b, long k) {
        Arrays.sort(a);
        Arrays.sort(b);
        int n = a.length, m = b.length;
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> {
            if (x[0] != y[0]) return Long.compare(x[0], y[0]);
            if (x[1] != y[1]) return Long.compare(x[1], y[1]);
            return Long.compare(x[2], y[2]);
        });
        for (int i = 0; i < n && i < k; i++) heap.add(new long[] {a[i] + b[0], i, 0});
        for (long taken = 1; taken <= k; taken++) {
            long[] top = heap.poll();  // viz: pop
            long price = top[0];
            int i = (int) top[1], j = (int) top[2];
            if (taken == k) return price;
            if (j + 1 < m) {
                heap.add(new long[] {a[i] + b[j + 1], i, j + 1});  // viz: push
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        System.out.println(kthCheapest(a, b, k));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

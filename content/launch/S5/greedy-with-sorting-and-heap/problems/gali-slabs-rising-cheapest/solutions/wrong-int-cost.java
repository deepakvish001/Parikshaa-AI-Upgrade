import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right heap method, but the cost is an int. With 10^5 slabs and heights
    // up to 10^6 the cost passes 2147483647 and wraps around.
    static long cheapestCost(long[] a) {
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());  // max-heap
        int cost = 0;
        for (long x : a) {
            heap.add(x);
            long top = heap.peek();
            if (top > x) {
                cost += top - x;
                heap.poll();
                heap.add(x);
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int j = 0; j < n; j++) a[j] = in.nextLong();
            out.append(cheapestCost(a)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

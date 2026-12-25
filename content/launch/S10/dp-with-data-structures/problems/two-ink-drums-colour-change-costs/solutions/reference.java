import java.io.*;
import java.util.*;

public class Main {
    static long minInkCost(int n, int k, int[] a, long[] w) {
        final long INF = 1L << 61;
        long[] stored = new long[k + 1];
        Arrays.fill(stored, INF);
        stored[0] = 0;
        long offset = 0, cheapest = 0;
        int last = 0;
        for (int colour : a) {
            if (colour == last) continue;
            long price = w[colour - 1];
            long keep = stored[colour] >= INF ? INF : stored[colour] + offset;
            offset += price;
            stored[colour] = INF;
            long value = Math.min(keep, cheapest + price);  // viz: move
            stored[last] = value - offset;
            cheapest = value;
            last = colour;
        }
        return cheapest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        long[] w = new long[k];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < k; i++) w[i] = in.nextLong();
        System.out.println(minInkCost(n, k, a, w));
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

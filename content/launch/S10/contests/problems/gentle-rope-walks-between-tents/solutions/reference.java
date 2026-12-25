import java.io.*;
import java.util.*;

public class Main {
    // h[0..n-1] are the tent heights. Return the number of pairs that can be joined.
    static long countRopes(int n, int[] h) {
        long[] tents = new long[n];
        int[] order = new int[n];
        for (int i = 0; i < n; i++) {
            order[i] = i - h[i];
            tents[i] = (long) (h[i] + i) * 10_000_000L + (i - h[i] + 2_000_000);
        }
        Arrays.sort(tents);
        Arrays.sort(order);
        int[] tree = new int[n + 1];
        long pairs = 0;
        for (long tent : tents) {
            int low = (int) (tent % 10_000_000L) - 2_000_000;
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (order[mid] < low) lo = mid + 1;
                else hi = mid;
            }
            int r = lo + 1;
            for (int x = r; x > 0; x &= x - 1) pairs += tree[x];  // viz: ask
            for (int x = r; x <= n; x += x & -x) tree[x]++;
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(countRopes(n, h));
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

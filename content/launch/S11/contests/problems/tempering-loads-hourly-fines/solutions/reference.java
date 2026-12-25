import java.io.*;
import java.util.*;

public class Main {
    static void layer(int lo, int hi, int left, int right, long[] total, long[] best, long[] now) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, cut = left;
        long value = Long.MAX_VALUE;
        for (int i = left; i <= right && i <= mid; i++) {
            long c = best[i] + (long) (mid - i) * (total[mid] - total[i]);
            if (c < value) { value = c; cut = i; }
        }
        now[mid] = value;  // viz: cut
        layer(lo, mid - 1, left, cut, total, best, now);
        layer(mid + 1, hi, cut, right, total, best, now);
    }
    // Return the smallest total fine.
    static long leastFine(int n, int k, int[] fine) {
        int[] order = fine.clone();
        Arrays.sort(order);
        long[] total = new long[n + 1];
        long[] best = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + order[i];
        for (int j = 0; j <= n; j++) best[j] = (long) j * total[j];
        for (int used = 2; used <= k; used++) {
            long[] now = new long[n + 1];
            layer(0, n, 0, n, total, best, now);
            best = now;
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] fine = new int[n];
        for (int i = 0; i < n; i++) fine[i] = in.nextInt();
        System.out.println(leastFine(n, k, fine));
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

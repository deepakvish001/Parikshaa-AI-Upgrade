import java.io.*;
import java.util.*;

public class Main {
    static long fewestNights(int n, int k, int[] a) {
        long total = 0, low = a[0], high = a[0];
        for (int x : a) {
            total += x;
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        if (low == high) return 0;
        if (n == k) return -1;
        long need = total - k * low;
        long start = Math.max(high, (need + n - k - 1) / (n - k));
        for (long target = start; target < start + k; target++) {
            long rest = n * target - total;  // viz: try
            if (rest % k == 0) return rest / k;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestNights(n, k, a));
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

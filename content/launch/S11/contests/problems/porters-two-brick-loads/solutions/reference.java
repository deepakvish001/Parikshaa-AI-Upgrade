import java.io.*;
import java.util.*;

public class Main {
    // Return the number of best ways to pair the bricks, modulo 998244353.
    static int countSplits(int n, int[] weight) {
        final long mod = 998244353L;
        int[] a = weight.clone();
        Arrays.sort(a);
        long limit = 0;
        for (int i = 0; i < n / 2; i++) limit = Math.max(limit, (long) a[i] + a[n - 1 - i]);
        long result = 1;
        int k = 0;
        while (k < n && 2L * a[n - 1 - k] > limit) {
            long rest = limit - a[n - 1 - k];
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (a[mid] <= rest) lo = mid + 1;
                else hi = mid;
            }
            result = result * (lo - k) % mod;  // viz: heavy
            k++;
        }
        for (int choices = n - 2 * k - 1; choices > 0; choices -= 2) {
            result = result * choices % mod;  // viz: light
        }
        return (int) result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] weight = new int[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        System.out.println(countSplits(n, weight));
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

import java.io.*;
import java.util.*;

public class Main {
    // Robot i: a[i] minutes a parcel, rests r[i] after every k[i] parcels. Return the smallest minutes.
    static long fastestFinish(int n, int s, long m, long[] a, long[] k, long[] r) {
        long low = 1, high = m * a[0] + (m - 1) / k[0] * r[0];
        long[] made = new long[n];
        while (low < high) {
            long mid = low + (high - low) / 2;
            for (int i = 0; i < n; i++) {
                long block = k[i] * a[i] + r[i];
                long count = mid / block * k[i] + Math.min(k[i], mid % block / a[i]);
                made[i] = Math.min(count, m);
            }
            Arrays.sort(made);
            long total = 0;
            for (int i = n - s; i < n; i++) total += made[i];
            if (total >= m) high = mid;  // viz: check
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        long m = in.nextLong();
        long[] a = new long[n], k = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            k[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(fastestFinish(n, s, m, a, k, r));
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

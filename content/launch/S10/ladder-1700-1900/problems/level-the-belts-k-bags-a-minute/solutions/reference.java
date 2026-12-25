import java.io.*;
import java.util.*;

public class Main {
    static long minMinutes(int n, int k, int[] a) {
        long total = 0, small = a[0], big = a[0];
        for (int x : a) {
            total += x;
            small = Math.min(small, x);
            big = Math.max(big, x);  // viz: read
        }
        if (k == n) return small == big ? 0 : -1;
        long g = n, other = k;
        while (other != 0) {
            long r = g % other;
            g = other;
            other = r;
        }
        if (total % g != 0) return -1;
        long step = k / g;
        long r0 = step, r1 = (n / g) % step, x0 = 0, x1 = 1;
        while (r1 != 0) {
            long q = r0 / r1;
            long r = r0 - q * r1, x = x0 - q * x1;
            r0 = r1;
            r1 = r;
            x0 = x1;
            x1 = x;
        }
        long inverse = (x0 % step + step) % step;
        long rest = (total / g % step) * inverse % step;
        long low = Math.max(big, (total - k * small + n - k - 1) / (n - k));
        long target = low + ((rest - low) % step + step) % step;
        return (n * target - total) / k;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(minMinutes(n, k, a));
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

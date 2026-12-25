import java.io.*;
import java.util.*;

public class Main {
    // The smallest number of posts to recut, or -1.
    static int fewestRecuts(int n, int g, int[] a, int[] f) {
        long low = Long.MIN_VALUE;
        int kept = 0, start = 0;
        long[] ends = new long[n];
        for (int i = 0; i <= n; i++) {
            if (i < n && f[i] == 0) continue;  // viz: wait
            long here = i < n ? a[i] - (long) i * g : Long.MAX_VALUE;
            if (here < low) return -1;
            int size = 0;
            for (int j = start; j < i; j++) {
                long x = a[j] - (long) j * g;
                if (x < low || x > here) continue;
                int lo = 0, hi = size;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (ends[mid] <= x) lo = mid + 1;
                    else hi = mid;
                }
                ends[lo] = x;
                if (lo == size) size++;
            }
            kept += size + (i < n ? 1 : 0);  // viz: close
            low = here;
            start = i + 1;
        }
        return n - kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt();
        int[] a = new int[n], f = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        System.out.println(fewestRecuts(n, g, a, f));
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

import java.io.*;
import java.util.*;

// Mistake: swaps the roles. It finds, for every router, the nearest room, and prints the
// largest of those. But a router far from every room does not matter; only rooms need signal.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        List<Long> rooms = new ArrayList<>(n);
        for (int i = 0; i < n; i++) rooms.add(in.nextLong());
        long[] b = new long[m];
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        Collections.sort(rooms);
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = rooms.get(i);
        long r = 0;
        for (int j = 0; j < m; j++) {
            long x = b[j];
            int lo = 0, hi = n - 1, k = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) { k = mid; hi = mid - 1; } else lo = mid + 1;
            }
            long d = Long.MAX_VALUE;
            if (k < n) d = a[k] - x;
            if (k > 0) d = Math.min(d, x - a[k - 1]);
            r = Math.max(r, d);
        }
        System.out.println(r);
    }
}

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

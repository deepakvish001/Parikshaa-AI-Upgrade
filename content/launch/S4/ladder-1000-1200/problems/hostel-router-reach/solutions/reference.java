import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Sorted as objects (a merge sort), never Arrays.sort on long[] against special tests.
        List<Long> list = new ArrayList<>(m);
        for (int j = 0; j < m; j++) list.add(in.nextLong());
        Collections.sort(list);
        long[] b = new long[m];
        for (int j = 0; j < m; j++) b[j] = list.get(j);
        // A gap can be 2 * 10^9, just under the int limit; long leaves room to spare.
        long r = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            // Closed search: the first router at or after x. If there is none, j stays m.
            int lo = 0, hi = m - 1, j = m;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (b[mid] >= x) {
                    j = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            long d = Long.MAX_VALUE;
            if (j < m) d = b[j] - x;
            if (j > 0) d = Math.min(d, x - b[j - 1]);
            r = Math.max(r, d);  // viz: room
        }
        System.out.println(r);  // viz: done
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

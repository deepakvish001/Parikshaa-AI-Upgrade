import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a day
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // last[v] = the LAST day index d (0..r-1) with pre[d] == v; pre[0] = 0 belongs to day 0
        HashMap<Long, Integer> last = new HashMap<>();
        last.put(0L, 0);
        long pre = 0;
        for (int r = 1; r <= n; r++) {
            pre += a[r];
            long need = pre - k;   // viz: day
            Integer d = last.get(need);
            if (d != null) {
                int l = d + 1;
                System.out.println(l + " " + r);   // viz: found
                return;
            }
            last.put(pre, r);   // store AFTER the lookup, so a stretch is never empty
        }
        System.out.println(-1);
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

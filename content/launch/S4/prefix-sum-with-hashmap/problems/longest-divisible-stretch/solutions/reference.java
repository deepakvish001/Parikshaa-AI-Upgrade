import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a day
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // first[m] = the FIRST prefix index d with pre[d] mod k == m; pre[0] = 0 gives {0: 0}
        HashMap<Long, Integer> first = new HashMap<>();
        first.put(0L, 0);
        long pre = 0;
        int best = 0;
        for (int i = 1; i <= n; i++) {
            pre += a[i];
            long rem = Math.floorMod(pre, k);   // Java % can be negative; floorMod is 0..k-1
            Integer old = first.putIfAbsent(rem, i);   // an old remainder keeps its first index
            int j = (old == null) ? i : old;
            best = Math.max(best, i - j);   // viz: day
        }
        System.out.println(best);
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

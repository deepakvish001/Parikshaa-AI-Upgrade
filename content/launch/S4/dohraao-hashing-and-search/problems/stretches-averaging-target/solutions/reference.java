import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // total = (a[0] - k) + ... + (a[i] - k). A stretch averages exactly k when its shifted total is 0,
        // that is, when the running total at its last trip equals the running total just before its first.
        HashMap<Long, Integer> seen = new HashMap<>(2 * n + 2);
        seen.put(0L, 1);   // before trip 1 the running total is 0
        long total = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            total += a[i] - k;
            int before = seen.getOrDefault(total, 0);
            ans += before;   // viz: trip
            seen.put(total, before + 1);
        }
        System.out.println(ans);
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // seen[p] = how many prefixes so far (the empty prefix included) have the XOR p
        HashMap<Long, Integer> seen = new HashMap<>(2 * n + 2);
        seen.put(0L, 1);
        long pre = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            pre ^= a[i];
            long need = pre ^ x;
            ans += seen.getOrDefault(need, 0);
            seen.merge(pre, 1, Integer::sum);   // viz: step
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // HashMap mixes the hash bits and turns a long chain into a tree, so planned collisions
        // do not hurt it the way they hurt unordered_map. Keys are boxed to Long.
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
        long ans = 0;   // up to n(n - 1) / 2, about 2 * 10^10: needs 64 bits
        for (int i = 0; i < n; i++) {
            long x = a[i];
            long need = k - x;
            ans += cnt.getOrDefault(need, 0);  // viz: look
            cnt.merge(x, 1, Integer::sum);  // viz: add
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

import java.io.*;
import java.util.*;

// Tempting: remembers the wrap-around arc, but counts it as (L - 1 - last) + first, as if the
// track ended at mark L - 1. The step from mark L - 1 back to mark 0 is 1 metre too, so the
// wrap arc comes out 1 metre short whenever it is the smallest.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        Arrays.sort(p);
        long ans = L;
        for (int i = 1; i < n; i++) ans = Math.min(ans, p[i] - p[i - 1]);
        long wrap = (L - 1 - p[n - 1]) + p[0];
        ans = Math.min(ans, wrap);
        System.out.println(ans);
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

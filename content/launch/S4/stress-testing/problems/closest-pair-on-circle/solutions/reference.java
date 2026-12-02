import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        Arrays.sort(p);
        // Around the track, the lamps in sorted order cut it into n arcs: the n - 1 gaps between
        // neighbours, and the wrap-around arc from the last lamp past the gate to the first.
        long ans = L;
        for (int i = 1; i < n; i++) {
            long gap = p[i] - p[i - 1];
            ans = Math.min(ans, gap);   // viz: gap
        }
        long wrap = L - p[n - 1] + p[0];
        ans = Math.min(ans, wrap);   // viz: wrap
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

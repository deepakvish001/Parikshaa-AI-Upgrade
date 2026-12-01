import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        HashSet<Integer> seen = new HashSet<>();   // the points inside the window p[l..r]; all different
        int l = 0;
        long s = 0;      // s = p[l] + ... + p[r], up to about 2 * 10^14
        long best = 0;
        for (int r = 0; r < n; r++) {
            int x = p[r];
            while (seen.contains(x)) {   // x would repeat: drop rounds from the left until the old x is gone
                seen.remove(p[l]);
                s -= p[l];
                l++;   // viz: drop
            }
            seen.add(x);
            s += x;
            best = Math.max(best, s);   // viz: add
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int all_and = a[0];  // start from a real user, not from 0
        int seen = 0;        // features that at least 1 user has
        int more = 0;        // features that at least 2 users have
        for (int i = 0; i < n; i++) {
            int m = a[i];
            all_and &= m;
            more |= seen & m;  // viz: more
            seen |= m;  // viz: seen
        }
        // Exactly 1 user: seen by someone, but not by 2 or more. Every mask is below 2^30, so int is enough.
        int once = seen & ~more;  // viz: once
        System.out.println(all_and + " " + seen + " " + Integer.bitCount(once));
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = 2 * n;
        // A cart total can reach 4 * 10^9, more than an int holds, so long.
        long[] w = new long[m];
        for (int i = 0; i < m; i++) w[i] = in.nextLong();
        // Once sorted, the lightest parcel must share a cart with the heaviest one.
        Arrays.sort(w);  // viz: sorted
        long target = w[0] + w[m - 1];
        boolean ok = true;
        for (int i = 0; i < n; i++) {
            long s = w[i] + w[m - 1 - i];  // viz: pair
            if (s != target) {
                ok = false;
                break;
            }
        }
        System.out.println(ok ? "YES " + target : "NO");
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

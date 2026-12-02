import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        // For each site r as the farthest tent, l is the first site within d of it.
        // The other 2 tents are any 2 of the m = r - l sites l..r - 1.
        int l = 0;
        long ans = 0;
        for (int r = 0; r < n; r++) {
            while (x[r] - x[l] > d) {
                l++;  // viz: move
            }
            long m = r - l;
            ans += m * (m - 1) / 2;  // viz: add
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

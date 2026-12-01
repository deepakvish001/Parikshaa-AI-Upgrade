import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long cap = in.nextLong();
        // Each kind is {kilos per crate, crates}.
        long[][] kinds = new long[m][];
        for (int i = 0; i < m; i++) {
            long c = in.nextLong(), u = in.nextLong();
            kinds[i] = new long[] {u, c};
        }
        // The heaviest crates first: each slot of the tempo gets the most kilos it can.
        Arrays.sort(kinds, (x, y) -> Long.compare(y[0], x[0]));
        long left = cap;  // free crate slots in the tempo
        long total = 0;   // up to 10^9 crates * 10^6 kilos = 10^15: 64-bit
        for (long[] kd : kinds) {
            long u = kd[0], c = kd[1];
            if (left == 0) {
                break;  // viz: full
            }
            long take = Math.min(c, left);
            total += take * u;
            left -= take;  // viz: load
        }
        System.out.println(total);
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

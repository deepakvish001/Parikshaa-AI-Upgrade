import java.io.*;
import java.util.*;

// Mistake: the difference array has n + 1 boxes (indices 0..n). A group that rides to the last
// stop writes d[n + 1], which does not exist: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] d = new long[n + 1];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            d[l] += x;
            d[r + 1] -= x;
        }
        StringBuilder out = new StringBuilder();
        long run = 0;
        for (int i = 1; i <= n; i++) {
            run += d[i];
            out.append(run).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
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

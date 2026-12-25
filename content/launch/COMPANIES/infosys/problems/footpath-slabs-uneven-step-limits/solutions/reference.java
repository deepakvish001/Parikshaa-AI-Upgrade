import java.io.*;
import java.util.*;

public class Main {
    // h holds n heights. Return the number of bricks.
    static long minBricks(int n, long up, long down, long[] h) {
        long[] b = h.clone();
        for (int i = 1; i < n; i++) b[i] = Math.max(b[i], b[i - 1] - down);  // viz: fwd
        for (int i = n - 2; i >= 0; i--) b[i] = Math.max(b[i], b[i + 1] - up);  // viz: bwd
        long total = 0;
        for (int i = 0; i < n; i++) total += b[i] - h[i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long up = in.nextLong(), down = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(minBricks(n, up, down, h));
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

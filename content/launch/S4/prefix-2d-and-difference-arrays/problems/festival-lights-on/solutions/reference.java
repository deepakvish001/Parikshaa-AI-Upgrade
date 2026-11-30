import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        // d counts flips: d[l] += 1, d[r + 1] -= 1. n + 2 boxes, because r + 1 can be n + 1.
        int[] d = new int[n + 2];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            d[l] += 1;
            d[r + 1] -= 1;  // viz: flip
        }
        // run = how many switches cover bulb i (at most 10^5). An odd count leaves the bulb on.
        int on = 0, run = 0;
        for (int i = 1; i <= n; i++) {
            run += d[i];
            int lit = run % 2;
            on += lit;  // viz: bulb
        }
        System.out.println(on);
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

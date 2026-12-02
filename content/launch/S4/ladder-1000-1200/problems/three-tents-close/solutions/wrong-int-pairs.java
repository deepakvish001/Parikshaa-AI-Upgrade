import java.io.*;
import java.util.*;

// Mistake: the total is a long, but m * (m - 1) / 2 is worked out in int, because m is an int.
// With m = 10^5 the product 10^10 wraps before it is turned into a long. This is the
// "(long) a * b placement" trap: the cast must come before the multiplication.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        int l = 0;
        long ans = 0;
        for (int r = 0; r < n; r++) {
            while (x[r] - x[l] > d) l++;
            int m = r - l;
            ans += m * (m - 1) / 2;
        }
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

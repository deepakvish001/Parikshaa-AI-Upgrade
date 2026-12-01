import java.io.*;
import java.util.*;

public class Main {
    // Return {the number of the k-th nearest van, the total distance of the k nearest vans}.
    // Nearer comes first; on equal distance the smaller van number comes first.
    // Distances reach 2 * 10^9 and the total reaches 2 * 10^14: use long.
    static long[] callVans(long[] p, long x, int k) {
        // TODO: your code here
        return new long[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
        int n = in.nextInt();
        int k = in.nextInt();
        long x = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long[] ans = callVans(p, x, k);
        System.out.println(ans[0] + " " + ans[1]);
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

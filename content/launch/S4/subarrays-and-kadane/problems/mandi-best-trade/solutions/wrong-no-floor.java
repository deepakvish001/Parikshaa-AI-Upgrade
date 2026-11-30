import java.io.*;
import java.util.*;

// Mistake: forgets that Rafiq bhai may skip trading. It takes the best of all buy-then-sell
// profits even when they are all negative, and with 1 day there is no pair at all, so it prints
// the starting value Long.MIN_VALUE.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long low = in.nextLong();
        long best = Long.MIN_VALUE;
        for (int i = 1; i < n; i++) {
            long x = in.nextLong();
            best = Math.max(best, x - low);
            low = Math.min(low, x);
        }
        System.out.println(best);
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

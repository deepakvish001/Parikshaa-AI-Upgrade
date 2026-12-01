import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n];   // p[0..n-1]: day d is p[d - 1]
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long[] pre = new long[n + 1];   // pre[i] = p[0] + ... + p[i - 1], the total of days 1..i
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
        // A stretch of days j + 1 .. i has total pre[i] - pre[j], and it has at least k days when j <= i - k.
        long low = pre[0];   // the smallest pre[j] over j = 0 .. i - k
        long best = Long.MIN_VALUE;
        for (int i = k; i <= n; i++) {
            low = Math.min(low, pre[i - k]);
            best = Math.max(best, pre[i] - low);   // viz: day
        }
        System.out.println(best);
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

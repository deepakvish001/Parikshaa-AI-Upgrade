import java.io.*;
import java.util.*;

// Mistake: thinks of a stretch as a pair of days lo < hi, so hi starts at lo + 1. The 1-day
// stretches (lo == hi) are never checked, and a single good day is not counted.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextLong();
        long count = 0;
        for (int lo = 1; lo <= n; lo++) {
            for (int hi = lo + 1; hi <= n; hi++) {
                if (pre[hi] - pre[lo - 1] > 0) count++;
            }
        }
        System.out.println(count);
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

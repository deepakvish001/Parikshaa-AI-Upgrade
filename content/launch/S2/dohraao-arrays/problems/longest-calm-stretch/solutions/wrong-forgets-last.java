import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares a stretch with the best only when it breaks. The last stretch never breaks
    // inside the loop, and there is no check after the loop, so it is never counted
    // (with one reading the answer is even 0).
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int best = 0;
        int cur = 1;
        for (int i = 1; i < n; i++) {
            if (Math.abs(a[i] - a[i - 1]) <= d) {
                cur++;
            } else {
                best = Math.max(best, cur);
                cur = 1;
            }
        }
        System.out.println(best);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            total += a[i];
        }
        // Flipping block l..r with sum s changes the total by -2 * s, so flip the block with the
        // smallest sum. cur = smallest sum of a block ending at i, worst = smallest so far.
        long cur = a[0], worst = a[0];
        for (int i = 1; i < n; i++) {
            cur = Math.min(a[i], cur + a[i]);
            worst = Math.min(worst, cur);   // viz: scan
        }
        // Flipping is optional: only flip when it helps.
        long ans = worst < 0 ? total - 2 * worst : total;   // viz: answer
        System.out.println(ans);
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

import java.io.*;
import java.util.*;

// Mistake: reads the budget as a long but keeps the running total in an int. With boxes of
// 10^9 the total passes 2^31 - 1 and wraps to a small or negative number, so "total > b" stays
// false. On 10 boxes of 10^9 with budget 5 * 10^9 it prints 6 instead of 5.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long b = in.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int l = 0, best = 0;
        int total = 0;
        for (int r = 0; r < n; r++) {
            if (r > 0 && p[r] < p[r - 1]) {
                l = r;
                total = 0;
            }
            total += p[r];
            while (total > b) {
                total -= p[l];
                l++;
            }
            best = Math.max(best, r - l + 1);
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

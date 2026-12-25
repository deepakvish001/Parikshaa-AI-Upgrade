import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of sacks on step i. Return {count, step, sacks}, or {0} if there is none.
    static long[] winningMoves(int n, int k, long[] a) {
        long total = 0;
        for (int i = 0; i < n; i++) {
            if ((i / k) % 2 == 1) total ^= a[i];  // viz: mix
        }
        long found = 0, step = 0, sacks = 0;
        for (int i = k; i < n; i++) {
            long c;
            if ((i / k) % 2 == 1) c = a[i] - (a[i] ^ total);
            else c = (a[i - k] ^ total) - a[i - k];
            if (c > 0 && c <= a[i]) {
                found++;  // viz: good
                if (found == 1) { step = i; sacks = c; }
            }
        }
        if (found == 0) return new long[] {0};
        return new long[] {found, step, sacks};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : winningMoves(n, k, a)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

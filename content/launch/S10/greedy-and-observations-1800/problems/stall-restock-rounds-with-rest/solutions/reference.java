import java.io.*;
import java.util.*;

public class Main {
    static long fewestRounds(long k, long[] a) {
        long most = 0, full = 0, total = 0;
        for (long x : a) {
            total += x;
            if (x > most) {
                most = x; full = 1;  // viz: top
            } else if (x == most) {
                full++;  // viz: same
            }
        }
        long rounds = Math.max(2 * most - 1, (total + k - 1) / k);
        if (rounds == 2 * most - 1 && full > k) rounds++;
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(fewestRounds(k, a));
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

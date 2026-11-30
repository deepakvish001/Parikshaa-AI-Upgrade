import java.io.*;
import java.util.*;

// Mistake: keeps the differences, the running raise and the pay in int. A pay of 10^9 that gets
// 2 raises of 10^9 is 3 * 10^9, past 2^31 - 1, and wraps around to a negative number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int[] d = new int[n + 2];
        for (int j = 0; j < q; j++) {
            int l = in.nextInt(), r = in.nextInt(), x = in.nextInt();
            d[l] += x;
            d[r + 1] -= x;
        }
        int best = Integer.MIN_VALUE, run = 0, who = 0;
        for (int i = 1; i <= n; i++) {
            run += d[i];
            int pay = a[i] + run;
            if (pay > best) {
                best = pay;
                who = i;
            }
        }
        System.out.println(best + " " + who);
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

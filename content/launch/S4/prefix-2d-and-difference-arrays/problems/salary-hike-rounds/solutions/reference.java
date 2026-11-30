import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // d[i] is how much the total raise changes from worker i - 1 to worker i. n + 2 boxes.
        long[] d = new long[n + 2];
        for (int j = 0; j < q; j++) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            d[l] += x;
            d[r + 1] -= x;  // viz: add
        }
        // run is the total raise of worker i; the final pay is the starting pay plus run.
        // A pay can reach about 10^14 in size, so everything is long.
        long best = Long.MIN_VALUE, run = 0;
        int who = 0;
        for (int i = 1; i <= n; i++) {
            run += d[i];
            long pay = a[i] + run;  // viz: pay
            if (pay > best) {  // strictly larger: on a tie the smaller index stays
                best = pay;
                who = i;  // viz: better
            }
        }
        System.out.println(best + " " + who);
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

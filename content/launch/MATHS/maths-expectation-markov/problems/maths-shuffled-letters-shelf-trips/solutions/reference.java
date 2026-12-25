import java.io.*;
import java.util.*;

public class Main {
    // v holds n village codes. Return {p, q} in lowest terms.
    static long[] shelfTrips(int n, int[] v) {
        Arrays.sort(v);
        long squares = 0, run = 0;
        for (int i = 0; i < n; i++) {
            run = (i > 0 && v[i] == v[i - 1]) ? run + 1 : 1;
            squares += 2 * run - 1;  // viz: letter
        }
        long p = n + (long) n * n - squares;
        long a = p, b = n;
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return new long[] {p / a, n / a};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        long[] r = shelfTrips(n, v);
        System.out.println(r[0] + " " + r[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    static long fewestMoves(int n, long[] a, long[] b) {
        long[] steps = new long[n];
        long run = 0, total = 0;
        for (int i = 0; i < n; i++) {
            run += b[i] - a[i];
            steps[i] = run;
            total += run;
        }
        if (run != 0 || total % n != 0) return -1;
        long first = -(total / n), x = 0, sum = 0, low = 0;
        for (int i = 0; i < n; i++) {
            sum += x;  // viz: pick
            low = Math.min(low, x);
            x += first + steps[i];
        }
        return sum - n * low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        System.out.println(fewestMoves(n, a, b));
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

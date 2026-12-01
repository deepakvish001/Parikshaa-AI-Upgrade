import java.io.*;
import java.util.*;

public class Main {
    static final long LIMIT = 1000000000L;  // f(10^9) > 10^18 >= T, so the answer is never above 10^9

    // Does a * t * t + b * t reach T? a * t * t can be 10^27, so it is never computed when it could overflow.
    static boolean reaches(long a, long b, long t, long T) {
        long bt = b * t;                  // at most 10^9 * 10^9 = 10^18: fits
        if (bt >= T) return true;
        long need = T - bt;               // 1 .. 10^18
        // a * (t * t) >= need  <=>  t * t >= ceil(need / a); t * t is at most 10^18: fits
        return t * t >= (need + a - 1) / a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong(), b = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long T = in.nextLong();
            // The course template, "first true" form: the first t in [lo, hi] with f(t) >= T.
            // hi = min(T, 10^9) surely reaches T, so it is a safe start for the best answer so far.
            long lo = 0, hi = Math.min(T, LIMIT), ans = hi;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }  // viz: probe
                else lo = mid + 1;
            }
            out.append(ans).append('\n');  // viz: answer
        }
        System.out.print(out);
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

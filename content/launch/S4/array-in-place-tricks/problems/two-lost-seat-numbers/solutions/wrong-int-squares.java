import java.io.*;
import java.util.*;

public class Main {
    // Bug: finds the lost seats x, y from s = x + y and sq = x^2 + y^2. The sums are long, but each
    // square is computed as int * int. For a seat above 46340 the square passes 2^31 - 1 and wraps
    // before it is widened to long; the wraps of the listed seats cancel, but a lost seat above
    // 46340 leaves a wrong square behind, so the square root and the answer are wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = 0, sq = 0;
        for (int k = 1; k <= n; k++) {
            s += k;
            sq += k * k;
        }
        for (int i = 0; i < n - 2; i++) {
            int v = in.nextInt();
            s -= v;
            sq -= v * v;
        }
        long diff = Math.round(Math.sqrt((double) (2 * sq - s * s)));   // y - x
        long x = (s - diff) / 2, y = (s + diff) / 2;
        System.out.println(x + " " + y);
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
}

import java.io.*;
import java.util.*;

// Mistake: keeps the totals in int. Each value fits, but 3 overs of 10^9 already make 3 * 10^9,
// more than 2^31 - 1, so the running total wraps to a negative number and the best is lost.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int cur = in.nextInt();
        int best = cur, s = 1, bl = 1, br = 1;
        for (int i = 2; i <= n; i++) {
            int x = in.nextInt();
            if (cur < 0) {
                cur = x;
                s = i;
            } else {
                cur += x;
            }
            if (cur > best) {
                best = cur; bl = s; br = i;
            }
        }
        System.out.println(best + " " + bl + " " + br);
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

import java.io.*;
import java.util.*;

// Mistake: keeps the totals in int. Each day fits, but 3 days of -10^9 make -3 * 10^9, below
// -2^31, so the running total wraps to a positive number and the real worst is lost.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int cur = in.nextInt();
        int worst = cur;
        for (int i = 1; i < n; i++) {
            int x = in.nextInt();
            if (cur > 0) cur = x;
            else cur += x;
            if (cur < worst) worst = cur;
        }
        System.out.println(worst);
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

import java.io.*;
import java.util.*;

// Correct answers, but too slow: for every query it walks s = 1, 2, 3, ... while s * s <= r.
// With r near 10^18 that is 10^9 steps for 1 query, and there are up to 10^4 queries.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long l = in.nextLong(), r = in.nextLong();
            long c = 0;
            for (long s = 1; s * s <= r; s++)
                if (s * s >= l) c++;
            out.append(c).append('\n');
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

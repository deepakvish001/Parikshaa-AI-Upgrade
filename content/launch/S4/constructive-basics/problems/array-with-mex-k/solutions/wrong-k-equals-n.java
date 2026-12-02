import java.io.*;
import java.util.*;

// Mistake: thinks k = n is impossible ("we need 1 more player for k"), so it prints -1 when k >= n.
// But 0, 1, ..., n - 1 uses exactly n players and its MEX is n.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            if (k >= n) {
                out.append("-1\n");
                continue;
            }
            for (int i = 0; i < n; i++) out.append(i < k ? i : k + 1).append(i + 1 < n ? ' ' : '\n');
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

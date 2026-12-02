import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] p = new int[n];
            int len = 0, lo = 1, hi = k + 1;
            while (lo <= hi) {
                p[len++] = lo++;
                if (lo <= hi) p[len++] = hi--;
            }
            // BUG: the leftover tiles start at k+1, which the zig-zag already used,
            // so tile k+1 is visited twice and tile n never
            for (int v = k + 1; len < n; v++) p[len++] = v;
            for (int i = 0; i < n; i++) out.append(p[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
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

import java.io.*;
import java.util.*;

// Wrong: moves past the slot that STARTS first instead of the one that ends first.
// The slot that starts first can still be free later and meet the next slot of the other person.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt();
            long[][] a = new long[n][2];
            long[][] b = new long[m][2];
            for (int i = 0; i < n; i++) {
                a[i][0] = in.nextLong();
                a[i][1] = in.nextLong();
            }
            for (int i = 0; i < m; i++) {
                b[i][0] = in.nextLong();
                b[i][1] = in.nextLong();
            }
            List<long[]> res = new ArrayList<>();
            int i = 0, j = 0;
            while (i < n && j < m) {
                long lo = Math.max(a[i][0], b[j][0]);
                long hi = Math.min(a[i][1], b[j][1]);
                if (lo < hi) res.add(new long[] {lo, hi});
                if (a[i][0] < b[j][0]) i++;
                else j++;
            }
            out.append(res.size()).append('\n');
            for (long[] s : res) out.append(s[0]).append(' ').append(s[1]).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

import java.io.*;
import java.util.*;

public class Main {
    // a, b: clean lists of free slots [l, r): sorted, no overlap, no touch inside one list.
    static List<long[]> commonSlots(long[][] a, long[][] b) {
        int i = 0, j = 0;
        List<long[]> res = new ArrayList<>();
        while (i < a.length && j < b.length) {
            long lo = Math.max(a[i][0], b[j][0]);
            long hi = Math.min(a[i][1], b[j][1]);  // viz: compare
            if (lo < hi) {
                // A real common slot (lo == hi would be an empty slot: they only touch).
                res.add(new long[] {lo, hi});  // viz: take
            }
            // The slot that ends first cannot meet any later slot of the other list: move past it.
            if (a[i][1] < b[j][1]) i++;
            else j++;
        }
        return res;
    }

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
            List<long[]> res = commonSlots(a, b);
            out.append(res.size()).append('\n');
            for (long[] s : res) out.append(s[0]).append(' ').append(s[1]).append('\n');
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

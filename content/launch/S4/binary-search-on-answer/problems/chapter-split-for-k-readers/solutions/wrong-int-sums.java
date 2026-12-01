import java.io.*;
import java.util.*;

// Mistake: keeps the pages, the running block total, lo and hi in int. The total of all chapters
// can be 10^14; hi = sum(p) wraps around and so does a block total, so the search goes wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] p = new int[n];
        int longest = 0, total = 0;
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            longest = Math.max(longest, p[i]);
            total += p[i];
        }
        int lo = longest, hi = total, ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int blocks = 1, cur = 0;
            for (int v : p) {
                if (cur + v > mid) {
                    blocks++;
                    cur = v;
                } else {
                    cur += v;
                }
            }
            if (blocks <= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(ans).append('\n');
        int pos = 0;
        for (int j = 0; j < k; j++) {
            int start = pos, cur = 0;
            while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
                cur += p[pos];
                pos++;
            }
            if (j > 0) out.append(' ');
            out.append(start + 1);
        }
        out.append('\n');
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

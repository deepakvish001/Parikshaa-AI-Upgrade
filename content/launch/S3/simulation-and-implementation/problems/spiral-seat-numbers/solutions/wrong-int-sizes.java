import java.io.*;
import java.util.*;

public class Main {
    // Bug: n, m, r, c and the ring index all fit in an int, so the program keeps
    // them in int and only the final seat number in long. But n + m and d * (n + m)
    // pass 2^31 on a big hall, so the count of outer seats is wrong.
    static int n, m;

    static long before(int d) {
        return 2 * d * (n + m) - 4 * d * d;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        m = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            if (st.nextToken().equals("P")) {
                int r = Integer.parseInt(st.nextToken()), c = Integer.parseInt(st.nextToken());
                int d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));
                int h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d;
                long off;
                if (r == top) off = c - left;
                else if (c == right) off = (w - 1) + (r - top);
                else if (r == bottom) off = (w - 1) + (h - 1) + (right - c);
                else off = 2 * (w - 1) + (h - 1) + (bottom - r);
                out.append(before(d) + off + 1).append('\n');
            } else {
                long k = Long.parseLong(st.nextToken());
                int lo = 0, hi = (Math.min(n, m) - 1) / 2;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if (before(mid) < k) lo = mid;
                    else hi = mid - 1;
                }
                int d = lo;
                long o = k - 1 - before(d);
                long h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, rr, cc;
                if (o <= w - 1) { rr = top; cc = left + o; }
                else if (o <= (w - 1) + (h - 1)) { rr = top + o - (w - 1); cc = right; }
                else if (o <= 2 * (w - 1) + (h - 1)) { rr = bottom; cc = right - (o - (w - 1) - (h - 1)); }
                else { rr = bottom - (o - 2 * (w - 1) - (h - 1)); cc = left; }
                out.append(rr).append(' ').append(cc).append('\n');
            }
        }
        System.out.print(out);
    }
}

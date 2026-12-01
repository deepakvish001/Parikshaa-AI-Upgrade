import java.io.*;
import java.util.*;

public class Main {
    static long n, m;

    // Seats in the d outer rings. n * m reaches 10^18, so every value is a long.
    static long before(long d) {
        return n * m - (n - 2 * d) * (m - 2 * d);
    }

    // The number of seat (r, c).
    static long seatOf(long r, long c) {
        long d = Math.min(Math.min(r - 1, c - 1), Math.min(n - r, m - c));
        long h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, off;
        if (r == top) off = c - left;
        else if (c == right) off = (w - 1) + (r - top);
        else if (r == bottom) off = (w - 1) + (h - 1) + (right - c);
        else off = 2 * (w - 1) + (h - 1) + (bottom - r);
        return before(d) + off + 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Long.parseLong(st.nextToken());
        m = Long.parseLong(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            if (st.nextToken().equals("P")) {
                long r = Long.parseLong(st.nextToken()), c = Long.parseLong(st.nextToken());
                long seat = seatOf(r, c);
                out.append(seat).append('\n');                                 // viz: seat
            } else {
                long k = Long.parseLong(st.nextToken());
                long lo = 0, hi = (Math.min(n, m) - 1) / 2;
                while (lo < hi) {
                    long mid = (lo + hi + 1) / 2;
                    if (before(mid) < k) lo = mid;
                    else hi = mid - 1;
                }
                long d = lo, o = k - 1 - before(d);
                long h = n - 2 * d, w = m - 2 * d, top = d + 1, left = d + 1, bottom = n - d, right = m - d, rr, cc;
                if (o <= w - 1) { rr = top; cc = left + o; }
                else if (o <= (w - 1) + (h - 1)) { rr = top + o - (w - 1); cc = right; }
                else if (o <= 2 * (w - 1) + (h - 1)) { rr = bottom; cc = right - (o - (w - 1) - (h - 1)); }
                else { rr = bottom - (o - 2 * (w - 1) - (h - 1)); cc = left; }
                out.append(rr).append(' ').append(cc).append('\n');            // viz: find
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

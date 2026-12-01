import java.io.*;
import java.util.*;

public class Main {
    static long need;
    static long[] s;

    // Greedy: close a part as soon as it reaches x; the tail that never reaches x joins the last part.
    // It stops early once it has need parts: more cuts are never required.
    static long parts(long x) {
        long cnt = 0, cur = 0;
        for (long v : s) {
            cur += v;
            if (cur >= x) {
                cnt++;
                cur = 0;
                if (cnt == need) return cnt;
            }
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        s = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            s[i] = in.nextLong();
            total += s[i];
        }
        need = k + 1;
        long lo = 1, hi = total / need, ans = 1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long c = parts(mid);
            if (c >= need) {
                ans = mid;   // viz: yes
                lo = mid + 1;
            } else {
                hi = mid - 1;   // viz: no
            }
        }
        System.out.println(ans);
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

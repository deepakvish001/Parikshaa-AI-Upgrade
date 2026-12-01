import java.io.*;
import java.util.*;

public class Main {
    // Bug: searches for the first booking that starts at or after minute t (the lower bound),
    // the reflex from "search for a value". The booking that holds minute t started before t,
    // so this only finds it when t is exactly a start minute.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] s = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s[mid] >= t) {
                    idx = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int ans = (idx >= 0 && s[idx] <= t && t < s[idx] + d[idx]) ? idx + 1 : 0;
            out.append(ans).append('\n');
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

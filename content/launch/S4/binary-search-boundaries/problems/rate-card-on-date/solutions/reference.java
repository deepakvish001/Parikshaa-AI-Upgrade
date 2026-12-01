import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] d = new int[n], r = new int[n];   // change i starts on day d[i] with the rate r[i]; days are strictly increasing
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            r[i] = in.nextInt();   // viz: load
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            // last true: the last change whose day is <= t (idx = -1 if t is before every change)
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (d[mid] <= t) {
                    idx = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            int ans = idx >= 0 ? r[idx] : -1;
            out.append(ans).append('\n');   // viz: answer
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

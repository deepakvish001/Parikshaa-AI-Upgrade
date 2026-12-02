import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        Arrays.sort(t);   // shortest problems first
        // pre[k] = time of the k shortest problems; pre[0] = 0, and pre only grows
        long[] pre = new long[n + 1];
        for (int k = 1; k <= n; k++) {
            pre[k] = pre[k - 1] + t[k - 1];   // viz: prefix
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long b = in.nextLong();
            // last k with pre[k] <= b, closed template (pre[0] = 0 always fits)
            int lo = 0, hi = n, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            out.append(ans).append(' ').append(pre[ans]).append('\n');   // viz: answer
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

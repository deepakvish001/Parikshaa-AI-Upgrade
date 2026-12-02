import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] rating = new int[n + 1];   // rating[1..n]
        for (int i = 1; i <= n; i++) rating[i] = in.nextInt();
        // sufmin[i] = min(rating[i..n]); it never decreases as i grows
        int[] sufmin = new int[n + 2];
        sufmin[n] = rating[n];
        for (int i = n - 1; i >= 1; i--) {
            sufmin[i] = Math.min(rating[i], sufmin[i + 1]);   // viz: suffix
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            // first i with sufmin[i] >= t, closed template; -1 if there is none
            int lo = 1, hi = n, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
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

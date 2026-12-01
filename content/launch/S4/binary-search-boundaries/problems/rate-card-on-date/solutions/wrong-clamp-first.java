import java.io.*;
import java.util.*;

// Wrong: when the asked day is before every change, the search ends with idx = -1, and this code
// "fixes" it to idx = 0, so it prints the first rate for days when no rate was in force yet.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] d = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt();
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (d[mid] <= t) { idx = mid; lo = mid + 1; } else hi = mid - 1;
            }
            idx = Math.max(idx, 0);
            out.append(r[idx]).append('\n');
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

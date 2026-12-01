import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        Arrays.sort(t);
        int m = 0;   // present days, sorted, each once, in d[0..m-1]
        long[] d = new long[n];
        for (int i = 0; i < n; i++)
            if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
        // The window d[l..r] spans d[r] - d[l] + 1 days; r - l + 1 of them are present, so
        // (d[r] - d[l]) - (r - l) are missing and need a certificate. Keep that at most k.
        // Certificates left over extend the run past its last day, so a window gives (r - l + 1) + k.
        long best = 0;
        int l = 0;
        for (int r = 0; r < m; r++) {
            while ((d[r] - d[l]) - (r - l) > k) {
                l++;   // viz: shrink
            }
            best = Math.max(best, r - l + 1);   // viz: grow
        }
        System.out.println(best + k);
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

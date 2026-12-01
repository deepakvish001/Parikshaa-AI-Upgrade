import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] h = new long[n];   // h[0..n-1]: pole 1 is h[0]
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int l = 0, r = n - 1;   // the 2 fingers start at the first and the last pole
        long best = 0;
        while (l < r) {
            long area = (long) (r - l) * Math.min(h[l], h[r]);
            best = Math.max(best, area);   // viz: area
            if (h[l] < h[r]) {
                l++;   // viz: move-left
            } else {
                r--;   // viz: move-right
            }
        }
        System.out.println(best);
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

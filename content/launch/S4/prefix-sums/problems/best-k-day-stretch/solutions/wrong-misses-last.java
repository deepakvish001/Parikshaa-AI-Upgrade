import java.io.*;
import java.util.*;

// Mistake: 0-based starts with "s < n - k". The last start is n - k (the window ending on the
// last day), so it is never tried. With k = n no window is tried at all.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + in.nextLong();
        long best = Long.MIN_VALUE;
        int start = 1;
        for (int s = 0; s < n - k; s++) {
            long total = pre[s + k] - pre[s];
            if (total > best) {
                best = total;
                start = s + 1;
            }
        }
        System.out.println(best + " " + start);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

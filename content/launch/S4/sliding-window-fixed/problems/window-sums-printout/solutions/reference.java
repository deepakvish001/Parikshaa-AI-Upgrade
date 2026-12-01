import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        // The first window is days 1..k (0-based 0..k-1). A total can reach 2 * 10^14, so long.
        long total = 0;
        for (int i = 0; i < k; i++) {
            total += d[i];  // viz: build
        }
        StringBuilder out = new StringBuilder().append(total);  // viz: first
        // Slide: day i comes in, day i - k leaves (0-based). The last window ends at i = n - 1.
        for (int i = k; i < n; i++) {
            total += d[i] - d[i - k];  // viz: slide
            out.append(' ').append(total);
        }
        // n - k + 1 totals on 1 line.
        System.out.println(out);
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

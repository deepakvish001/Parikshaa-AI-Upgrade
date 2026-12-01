import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        // The window of nights 1..k is the first one. A total can reach 2 * 10^14, so long.
        long total = 0;
        for (int i = 0; i < k; i++) total += c[i];
        long best = total;
        int start = 1;  // viz: first
        // Slide right: night i + 1 (index i) comes in, night i - k + 1 (index i - k) goes out.
        for (int i = k; i < n; i++) {
            total += c[i] - c[i - k];
            int s = i - k + 2;  // viz: slide
            if (total < best) {  // strictly smaller: on a tie the earlier start stays
                best = total;
                start = s;  // viz: better
            }
        }
        System.out.println(best + " " + start);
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

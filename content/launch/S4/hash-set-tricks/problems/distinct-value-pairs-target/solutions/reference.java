import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        HashSet<Long> seen = new HashSet<>(2 * n + 1);    // numbers read so far
        HashSet<Long> found = new HashSet<>(2 * n + 1);   // smaller number of each jodi
        for (int i = 0; i < n; i++) {
            long x = a[i];
            long need = t - x;   // can reach 3 * 10^9 in size, so 64-bit
            if (seen.contains(need)) {
                found.add(Math.min(x, need));   // viz: hit
            }
            seen.add(x);   // viz: look
        }
        System.out.println(found.size());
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

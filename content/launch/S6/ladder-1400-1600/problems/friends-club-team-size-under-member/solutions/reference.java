import java.io.*;
import java.util.*;

public class Main {
    // Return the team size for each member in asked.
    static long[] teamSizes(long n, long[] asked) {
        long[] sizes = new long[asked.length];
        for (int i = 0; i < asked.length; i++) {
            long first = asked[i], last = asked[i], total = 0;
            while (first <= n) {
                total += Math.min(last, n) - first + 1;  // viz: level
                first = 2 * first;
                last = 2 * last + 1;
            }
            sizes[i] = total;
        }
        return sizes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[] asked = new long[q];
        for (int i = 0; i < q; i++) asked[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long size : teamSizes(n, asked)) out.append(size).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

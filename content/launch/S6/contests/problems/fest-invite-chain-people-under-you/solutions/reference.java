import java.io.*;
import java.util.*;

public class Main {
    // asked is the list of x. Return the team sizes in order.
    static long[] teamSizes(long n, long[] asked) {
        long[] result = new long[asked.length];
        for (int i = 0; i < asked.length; i++) {
            long first = asked[i], last = asked[i], total = 0;
            while (first <= n) {
                total += (last < n ? last : n) - first + 1;
                first = 2 * first;
                last = 2 * last + 1;
            }
            result[i] = total;  // viz: team
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[] asked = new long[q];
        for (int i = 0; i < q; i++) asked[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long total : teamSizes(n, asked)) out.append(total).append('\n');
        System.out.print(out);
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

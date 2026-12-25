import java.io.*;
import java.util.*;

public class Main {
    // Count the members of the branch of k who teach nobody.
    static long endMembers(long n, long k) {
        long firstEnd = n / 2 + 1;
        long low = k, high = k, total = 0;
        while (low <= n) {
            long top = Math.min(high, n);
            if (top >= firstEnd) total += top - Math.max(low, firstEnd) + 1;
            low = 2 * low;
            high = 2 * high + 1;  // viz: row
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        System.out.println(endMembers(n, k));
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

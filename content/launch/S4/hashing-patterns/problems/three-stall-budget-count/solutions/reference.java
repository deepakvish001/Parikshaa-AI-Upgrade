import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();   // up to 3 * 10^9: does not fit in int
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        HashMap<Long, Integer> before = new HashMap<>();   // price -> stalls left of stall j
        long ways = 0;   // up to about 1.07 * 10^10: needs 64 bits
        for (int j = 0; j < n; j++) {
            // Stall j is the middle stall. For every right stall k > j, the left stall must
            // cost T - a[j] - a[k]; before says how many left stalls i < j have that price.
            long found = 0;
            for (int k = j + 1; k < n; k++) {
                Integer c = before.get(T - a[j] - a[k]);
                if (c != null) found += c;
            }
            ways += found;   // viz: middle
            before.merge(a[j], 1, Integer::sum);   // viz: add
        }
        System.out.println(ways);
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

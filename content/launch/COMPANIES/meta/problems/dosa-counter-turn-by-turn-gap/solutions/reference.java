import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the orders. Return {number of special shifts, longest length}.
    static long[] fairShifts(int n, long d, long[] a) {
        java.util.TreeMap<Long, long[]>[] seen = new java.util.TreeMap[] {new java.util.TreeMap<>(), new java.util.TreeMap<>()};
        seen[0].put(0L, new long[] {1, 0});
        long total = 0, found = 0, longest = 0;
        for (int r = 1; r <= n; r++) {
            total += r % 2 == 1 ? a[r - 1] : -a[r - 1];
            for (int parity = 0; parity < 2; parity++) {
                long[] hit = seen[parity].get(parity == 0 ? total - d : total + d);
                if (hit != null) {
                    found += hit[0];
                    longest = Math.max(longest, r - hit[1]);
                }
            }
            long[] slot = seen[r % 2].get(total);
            if (slot == null) seen[r % 2].put(total, new long[] {1, r});  // viz: store
            else slot[0]++;
        }
        return new long[] {found, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] answer = fairShifts(n, d, a);
        System.out.println(answer[0] + " " + answer[1]);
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

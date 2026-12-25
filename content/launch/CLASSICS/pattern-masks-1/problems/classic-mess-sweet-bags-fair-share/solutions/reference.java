import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest possible largest share.
    static int fairShare(int[] bags, int k) {
        int n = bags.length;
        int full = 1 << n;
        int[] total = new int[full];
        for (int mask = 1; mask < full; mask++) {
            total[mask] = total[mask & (mask - 1)] + bags[Integer.numberOfTrailingZeros(mask)];
        }
        int[] best = total.clone();
        for (int child = 1; child < k; child++) {
            int[] now = best.clone();
            for (int mask = 1; mask < full; mask++) {
                for (int sub = mask; sub > 0; sub = (sub - 1) & mask) {
                    now[mask] = Math.min(now[mask], Math.max(total[sub], best[mask ^ sub]));
                }
                // viz: split
            }
            best = now;
        }
        return best[full - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] bags = new int[n];
        for (int i = 0; i < n; i++) bags[i] = in.nextInt();
        System.out.println(fairShare(bags, k));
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

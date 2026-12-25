import java.io.*;
import java.util.*;

public class Main {
    // Return the stones in order, or {-1}.
    static int[] heaviestOrder(int n, long total) {
        if (total < n || total > (long) n * (n + 1) / 2) return new int[] {-1};
        long need = total - n;
        int lo = 1, hi = n, at = 0;
        int[] order = new int[n];
        for (long left = n; left >= 2; left--) {
            long run = lo - 1;
            long most = (left - 1) * run + (left - 1) * (left - 2) / 2;
            long extra = need - most;
            if (extra <= 0) {
                order[at++] = hi;  // viz: heavy
                hi--;
                need -= run;
            } else if (extra < left - 1) {
                int pick = hi - (int) extra;
                order[at++] = pick;  // viz: middle
                for (int stone = lo; stone <= hi; stone++)
                    if (stone != pick) order[at++] = stone;  // viz: rest
                return order;
            } else {
                order[at++] = lo;  // viz: light
                lo++;
                need -= run + 1;
            }
        }
        order[at] = lo;
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = in.nextLong();
        int[] order = heaviestOrder(n, total);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out);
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

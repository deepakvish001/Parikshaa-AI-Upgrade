import java.io.*;
import java.util.*;

public class Main {
    // Fill w (length n) and return the heaviest weight, or return -1.
    static long packCrates(int n, long k, long total, long[] w) {
        long rest = total - k * (k - 1) / 2, spare = n - k;
        if (rest < 0 || (spare == 0 && rest > 0)) return -1;
        long heavy = 0, low = 0, top = k - 1, cap = k - 1;
        if (k > 0 && rest <= spare * (k - 1)) {
            heavy = 0;
        } else if (k == 0) {
            if (rest < n) return -1;
            heavy = spare;
            low = 1;
            top = (rest + n - 1) / n;
            cap = 0;
        } else {
            heavy = Math.min(spare, rest / (k + 1));
            if (heavy == 0) return -1;
            low = k + 1;
            long over = rest - spare * (k - 1);
            top = Math.max(k + 1, k - 1 + (over + heavy - 1) / heavy);
        }
        long left = rest - heavy * low;
        for (int i = 0; i < k; i++) w[i] = i;
        for (int i = 0; i < spare; i++) {
            long base = i < heavy ? low : 0, roof = i < heavy ? top : cap;
            long add = Math.min(left, roof - base);
            left -= add;
            w[(int) k + i] = base + add;  // viz: fill
        }
        return top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong(), total = in.nextLong();
        long[] w = new long[n];
        long top = packCrates(n, k, total, w);
        System.out.println(top);
        if (top != -1) {
            StringBuilder out = new StringBuilder();
            for (long x : w) out.append(x).append(' ');
            System.out.println(out);
        }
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

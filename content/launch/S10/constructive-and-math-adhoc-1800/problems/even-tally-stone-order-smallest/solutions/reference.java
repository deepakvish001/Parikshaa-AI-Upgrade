import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(int odd, int even, int parity, int want) {
        int fromOdd = (odd + parity) / 2;
        int low = fromOdd + (parity == 1 || odd > 0 ? 0 : even);
        int high = fromOdd + (parity == 0 || odd > 0 ? even : 0);
        return low <= want && want <= high;
    }

    // Return the order, or null when impossible.
    static int[] stoneOrder(int n, int q) {
        int odd = (n + 1) / 2, even = n / 2;
        if (!possible(odd, even, 0, q)) return null;
        int nextOdd = 1, nextEven = 2, parity = 0;
        int[] order = new int[n];
        for (int step = 0; step < n; step++) {
            int flip = odd > 0 && !(even > 0 && nextEven < nextOdd) ? 1 : 0;
            int after = parity ^ flip;
            if (!possible(odd - flip, even - 1 + flip, after, q - (after == 0 ? 1 : 0))) {
                flip ^= 1;
                after = parity ^ flip;
            }
            if (flip == 1) {
                order[step] = nextOdd;
                nextOdd += 2;
                odd--;
            } else {
                order[step] = nextEven;
                nextEven += 2;
                even--;
            }
            parity = after;
            q -= parity == 0 ? 1 : 0;  // viz: put
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] order = stoneOrder(n, q);
        StringBuilder out = new StringBuilder();
        if (order == null) out.append(-1);
        else for (int x : order) out.append(x).append(' ');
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

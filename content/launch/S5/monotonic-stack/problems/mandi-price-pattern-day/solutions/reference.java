import java.io.*;
import java.util.*;

public class Main {
    // The first day k (counted from 1) with days i < j < k and a[i] < a[k] < a[j]; -1 if none.
    static int firstSettleDay(int[] a) {
        int n = a.length;
        int[] low = new int[n];  // low[j] = the lowest price before day j (only read for days on the stack)
        int lowest = Integer.MAX_VALUE;  // the lowest price before day k
        int[] st = new int[n];  // possible peaks j; prices strictly fall from bottom to top
        int top = -1;
        for (int k = 0; k < n; k++) {
            // A peak not above a[k] cannot help day k. Day k is a better peak for every later day:
            // it is at least as high, and the lowest price before it is at most as low.
            while (top >= 0 && a[st[top]] <= a[k]) {
                top--;  // viz: pop
            }
            // Now every peak on the stack is above a[k]. The top has the lowest low (the latest day).
            if (top >= 0 && low[st[top]] < a[k]) {
                return k + 1;  // viz: found
            }
            low[k] = lowest;
            st[++top] = k;  // viz: push
            lowest = Math.min(lowest, a[k]);
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(firstSettleDay(a)).append('\n');
        }
        System.out.print(out);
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

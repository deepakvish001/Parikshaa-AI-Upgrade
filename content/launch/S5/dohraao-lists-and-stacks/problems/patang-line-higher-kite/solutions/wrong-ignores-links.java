import java.io.*;
import java.util.*;

public class Main {
    // Mistake: ignores the next links and assumes kite k + 1 is tied right after kite k.
    static int[] higherKiteGaps(int head, int[] nxt, int[] h) {
        int n = h.length - 1;
        int[] gap = new int[n + 1];
        int[] stk = new int[n + 1];
        int top = 0;
        for (int k = 1; k <= n; k++) {
            while (top > 0 && h[stk[top - 1]] < h[k]) {
                int low = stk[--top];
                gap[low] = k - low;
            }
            stk[top++] = k;
        }
        return gap;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), head = in.nextInt();
        int[] nxt = new int[n + 1], h = new int[n + 1];
        for (int k = 1; k <= n; k++) nxt[k] = in.nextInt();
        for (int k = 1; k <= n; k++) h[k] = in.nextInt();
        int[] gap = higherKiteGaps(head, nxt, h);
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= n; k++) {
            if (k > 1) out.append(' ');
            out.append(gap[k]);
        }
        System.out.println(out);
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

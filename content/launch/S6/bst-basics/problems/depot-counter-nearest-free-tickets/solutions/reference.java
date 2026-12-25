import java.io.*;
import java.util.*;

public class Main {
    // Return {low, high} for one passenger, -1 where there is none.
    static int[] nearTickets(int n, int[] val, int[] left, int[] right, int x) {
        int node = 1, low = -1, high = -1;
        while (node != 0) {
            int here = val[node];  // viz: look
            if (here == x) return new int[] {x, x};
            if (here < x) {
                low = here;
                node = right[node];
            } else {
                high = here;
                node = left[node];
            }
        }
        return new int[] {low, high};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int[] answer = nearTickets(n, val, left, right, in.nextInt());
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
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

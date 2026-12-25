import java.io.*;
import java.util.*;

public class Main {
    // w[i] grams of kind i (1-based). Return n rows {p, x, q}.
    static long[][] packBoxes(int n, long W, long[] w) {
        int[] small = new int[n + 1], big = new int[n + 1];
        int ns = 0, nb = 0;
        for (int i = 1; i <= n; i++) {
            if (w[i] <= W) small[ns++] = i;
            else big[nb++] = i;
        }
        long[][] boxes = new long[n][];
        for (int b = 0; b < n; b++) {
            int p, q;
            long x;
            if (ns > 0) {
                p = small[--ns];
                x = w[p];
                q = p;
                if (x < W) {
                    q = big[nb - 1];
                    w[q] -= W - x;  // viz: top
                }
            } else {
                p = q = big[nb - 1];
                x = W;
                w[p] -= W;  // viz: full
            }
            if (nb > 0 && w[big[nb - 1]] <= W) {
                int last = big[--nb];
                if (w[last] > 0) small[ns++] = last;
            }
            boxes[b] = new long[] {p, x, q};  // viz: box
        }
        return boxes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong();
        long[] w = new long[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (long[] box : packBoxes(n, W, w)) sb.append(box[0]).append(' ').append(box[1]).append(' ').append(box[2]).append('\n');
        System.out.print(sb);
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

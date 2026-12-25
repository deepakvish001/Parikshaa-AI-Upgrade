import java.io.*;
import java.util.*;

public class Main {
    static int findDull(int[] jump, int x) {
        while (jump[x] != x) {
            jump[x] = jump[jump[x]];
            x = jump[x];
        }
        return x;
    }

    // nights[i] is {l, r}, asks[j] is {a, b, k}. Return the answer for each inspector.
    static int[] firstNights(int n, int[][] nights, int[][] asks) {
        int m = nights.length, never = m + 1;
        int[] first = new int[n], jump = new int[n + 2];
        Arrays.fill(first, never);
        for (int i = 0; i < n + 2; i++) jump[i] = i;
        for (int night = 1; night <= m; night++) {
            int r = nights[night - 1][1];
            for (int x = findDull(jump, nights[night - 1][0]); x <= r; x = findDull(jump, x)) {
                first[x - 1] = night;  // viz: paint
                jump[x] = x + 1;
            }
        }
        final int BITS = 15;
        int[][] zeros = new int[BITS][n + 1];
        int[] count = new int[BITS], row = first.clone();
        for (int bit = BITS - 1; bit >= 0; bit--) {
            for (int i = 0; i < n; i++) zeros[bit][i + 1] = zeros[bit][i] + 1 - (row[i] >> bit & 1);
            count[bit] = zeros[bit][n];
            int[] next = new int[n];
            int low = 0, high = count[bit];
            for (int v : row) {
                if ((v >> bit & 1) == 1) next[high++] = v;
                else next[low++] = v;
            }
            row = next;
        }
        int[] answers = new int[asks.length];
        for (int j = 0; j < asks.length; j++) {
            int lo = asks[j][0] - 1, hi = asks[j][1], k = asks[j][2], value = 0;
            for (int bit = BITS - 1; bit >= 0; bit--) {
                int zl = zeros[bit][lo], zr = zeros[bit][hi];
                if (k <= zr - zl) {
                    lo = zl;
                    hi = zr;
                } else {
                    k -= zr - zl;
                    value |= 1 << bit;
                    lo = count[bit] + lo - zl;
                    hi = count[bit] + hi - zr;
                }
            }
            answers[j] = value <= m ? value : -1;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] nights = new int[m][2];
        for (int[] p : nights) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        int[][] asks = new int[q][3];
        for (int[] a : asks) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
            a[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : firstNights(n, nights, asks)) out.append(v).append('\n');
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

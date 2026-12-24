import java.io.*;
import java.util.*;

public class Main {
    // Each order is {l, r, d}. Return the card number (or -1) for every order.
    static int[] pickCards(int[] weights, long[][] orders) {
        int n = weights.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + weights[i];
        int[] answers = new int[orders.length];
        for (int k = 0; k < orders.length; k++) {
            int l = (int) orders[k][0], r = (int) orders[k][1];
            long size = total[r] - total[l - 1];
            if (size == 0) {
                answers[k] = -1;
                continue;
            }
            long position = total[l - 1] + orders[k][2] % size;
            int lo = l, hi = r;
            while (lo < hi) {
                int mid = (lo + hi) / 2;  // viz: halve
                if (total[mid] > position) hi = mid;
                else lo = mid + 1;
            }
            answers[k] = lo;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] weights = new int[n];
        for (int i = 0; i < n; i++) weights[i] = in.nextInt();
        long[][] orders = new long[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) orders[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int card : pickCards(weights, orders)) out.append(card).append('\n');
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

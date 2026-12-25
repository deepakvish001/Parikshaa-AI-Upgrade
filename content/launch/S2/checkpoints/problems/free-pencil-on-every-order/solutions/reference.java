import java.io.*;
import java.util.*;

public class Main {
    static int paidFor(int x, int k) {
        return x - x / (k + 1);
    }

    static long totalPaid(int q, int k, int[] x) {
        long total = 0;
        for (int i = 0; i < q; i++) {
            total += paidFor(x[i], k);  // viz: order
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int k = in.nextInt();
        int[] x = new int[q];
        for (int i = 0; i < q; i++) x[i] = in.nextInt();
        System.out.println(totalPaid(q, k, x));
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

import java.io.*;
import java.util.*;

public class Main {
    // price[k - 1] is the price of a piece of k feet
    static long bestProfit(int L, int m, int c, int[] price) {
        long[] best = new long[L + 1];
        for (int size = 1; size <= L; size++) {
            long top = size <= m ? price[size - 1] : Long.MIN_VALUE;
            for (int k = 1; k <= m && k < size; k++) {
                long value = price[k - 1] - c + best[size - k];
                if (value > top) top = value;
            }
            best[size] = top;  // viz: size
        }
        return best[L];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int L = in.nextInt();
        int m = in.nextInt();
        int c = in.nextInt();
        int[] price = new int[m];
        for (int i = 0; i < m; i++) price[i] = in.nextInt();
        System.out.println(bestProfit(L, m, c, price));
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

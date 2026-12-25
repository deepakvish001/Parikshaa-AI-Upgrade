import java.io.*;
import java.util.*;

public class Main {
    // price[size - 1] is the price of a piece of size metres.
    static int bestCloth(int n, int k, int f, int[] price) {
        int[] best = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            int top = x <= k ? price[x - 1] : -1000000000;
            for (int len = 1; len <= k && len < x; len++) {
                top = Math.max(top, price[len - 1] - f + best[x - len]);
            }
            best[x] = top;  // viz: length
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), f = in.nextInt();
        int[] price = new int[k];
        for (int i = 0; i < k; i++) price[i] = in.nextInt();
        System.out.println(bestCloth(n, k, f, price));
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

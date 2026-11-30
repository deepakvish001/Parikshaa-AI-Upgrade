import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];   // a[0..n-1]: the number on each card
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // plus  = best score of a block that ends at card i, where card i gets a + sign
        // minus = best score of a block that ends at card i, where card i gets a - sign
        long plus = a[0];             // the only block that ends at card 0 is [card 0], with a +
        long minus = Long.MIN_VALUE;  // a block cannot start with a -, so card 0 never gets a -
        long best = a[0];
        for (int i = 1; i < n; i++) {
            // card i gets +: it starts a new block, or it follows a card that got a -
            // card i gets -: it must follow a card that got a +
            long newPlus = a[i] + Math.max(minus, 0L);
            minus = plus - a[i];
            plus = newPlus;
            best = Math.max(best, Math.max(plus, minus));   // viz: card
        }
        System.out.println(best);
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

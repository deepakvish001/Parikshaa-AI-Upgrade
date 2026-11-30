import java.io.*;
import java.util.*;

public class Main {
    // Bug: forgets blocks of 1 card. It only scores blocks of at least 2 cards, so it misses a
    // single big card (5 20 4 has the answer 20) and has no answer at all when n = 1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Only blocks of 2 or more cards: one that ends with a - on card i, or one that
        // ends with a + on card i after a card with a - (never a + block that starts at card i).
        long plus = a[0], minus = Long.MIN_VALUE, best = Long.MIN_VALUE;
        for (int i = 1; i < n; i++) {
            long longPlus = (minus == Long.MIN_VALUE) ? Long.MIN_VALUE : a[i] + minus;
            long newPlus = a[i] + Math.max(minus, 0L);
            minus = plus - a[i];
            plus = newPlus;
            best = Math.max(best, Math.max(minus, longPlus));
        }
        System.out.println(best);
    }
}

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

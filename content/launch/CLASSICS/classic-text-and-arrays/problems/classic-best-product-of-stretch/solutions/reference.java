import java.io.*;
import java.util.*;

public class Main {
    // Return the largest product of an unbroken stretch of at least one card.
    static long bestProduct(int[] card) {
        long high = card[0], low = card[0], best = card[0];
        for (int i = 1; i < card.length; i++) {
            long x = card[i];
            long a = high * x, b = low * x;
            high = Math.max(x, Math.max(a, b));
            low = Math.min(x, Math.min(a, b));
            best = Math.max(best, high);  // viz: take
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] card = new int[n];
        for (int i = 0; i < n; i++) card[i] = in.nextInt();
        System.out.println(bestProduct(card));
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

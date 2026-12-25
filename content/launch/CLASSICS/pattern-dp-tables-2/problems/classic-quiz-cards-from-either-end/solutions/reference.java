import java.io.*;
import java.util.*;

public class Main {
    // cards is the row from left to right, mult[i] belongs to turn i. Return the largest total.
    static long bestScore(int[] cards, int[] mult) {
        int n = cards.length, m = mult.length;
        long[] best = new long[m + 1];
        for (int turn = m - 1; turn >= 0; turn--) {
            long k = mult[turn];
            for (int left = 0; left <= turn; left++) {
                int right = n - 1 - (turn - left);
                long a = k * cards[left] + best[left + 1];
                long b = k * cards[right] + best[left];
                best[left] = Math.max(a, b);  // viz: pick
            }
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] cards = new int[n];
        int[] mult = new int[m];
        for (int i = 0; i < n; i++) cards[i] = in.nextInt();
        for (int i = 0; i < m; i++) mult[i] = in.nextInt();
        System.out.println(bestScore(cards, mult));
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

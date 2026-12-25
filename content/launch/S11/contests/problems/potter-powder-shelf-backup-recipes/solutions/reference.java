import java.io.*;
import java.util.*;

public class Main {
    // Return the number of safe non-empty shelves.
    static int countShelves(int m, int[] cards) {
        int size = 1 << m;
        int[] once = new int[size];
        int[] twice = new int[size];
        for (int card : cards) {
            twice[card] |= once[card];
            once[card] = card;  // viz: card
        }
        for (int bit = 0; bit < m; bit++) {
            int step = 1 << bit;  // viz: bit
            for (int s = 0; s < size; s++) {
                if ((s & step) == 0) continue;
                int t = s ^ step;
                twice[s] |= twice[t] | (once[s] & once[t]);
                once[s] |= once[t];
            }
        }
        int total = 0;
        for (int s = 1; s < size; s++)
            if (twice[s] == s) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] cards = new int[n];
        for (int i = 0; i < n; i++) cards[i] = in.nextInt();
        System.out.println(countShelves(m, cards));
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

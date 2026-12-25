import java.io.*;
import java.util.*;

public class Main {
    // Return the cards of all rooms after k Sundays.
    static int[] cardsAfter(int[] cards, int[] closed, long k) {
        int[] rooms = new int[cards.length];
        int m = 0;
        for (int i = 0; i < cards.length; i++)
            if (closed[i] == 0) rooms[m++] = i;
        int[] result = cards.clone();
        for (int i = 0; i < m; i++) {
            result[rooms[(int) ((i + k) % m)]] = cards[rooms[i]];  // viz: move
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] cards = new int[n];
        int[] closed = new int[n];
        for (int i = 0; i < n; i++) cards[i] = in.nextInt();
        for (int i = 0; i < n; i++) closed[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : cardsAfter(cards, closed, k)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

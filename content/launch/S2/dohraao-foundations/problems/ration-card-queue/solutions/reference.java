import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_CARD = 1000000;
    static int[] cnt = new int[MAX_CARD + 1];

    // A card number joins the answer at the moment its box reaches 2, so it is counted once.
    static int countRepeated(int[] cards) {
        int repeated = 0;
        for (int card : cards) {
            cnt[card]++;
            if (cnt[card] == 2) {
                repeated++;  // viz: repeat
            }
        }
        for (int card : cards) cnt[card] = 0;  // reset only the boxes this test touched
        return repeated;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] cards = new int[n];
            for (int k = 0; k < n; k++) cards[k] = in.nextInt();
            int answer = countRepeated(cards);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

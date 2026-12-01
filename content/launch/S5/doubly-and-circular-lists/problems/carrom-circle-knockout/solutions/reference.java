import java.io.*;
import java.util.*;

public class Main {
    // Players 1..n sit in a circle: a circular doubly linked list in two arrays.
    // score[p] is player p's score (score[0] is unused). Returns the round in which each
    // player left, 0 for players who never left (index 0 of the result is player 1).
    static int[] knockoutRounds(int n, int[] score) {
        int[] nxt = new int[n + 1], prv = new int[n + 1];
        for (int p = 1; p <= n; p++) {
            nxt[p] = p % n + 1;
            prv[p] = (p - 2 + n) % n + 1;
        }
        int[] gone = new int[n + 1], seen = new int[n + 1];
        int alive = n;
        int[] cand = new int[2 * n + 2];
        int candLen = 0;
        for (int p = 1; p <= n; p++) cand[candLen++] = p;  // only these players can leave this round
        int[] losers = new int[n];
        int rnd = 0;
        while (alive >= 3 && candLen > 0) {
            rnd++;
            int lose = 0;
            for (int i = 0; i < candLen; i++) {
                int p = cand[i];
                if (gone[p] != 0 || seen[p] == rnd) continue;
                seen[p] = rnd;
                if (score[p] < score[prv[p]] && score[p] < score[nxt[p]]) losers[lose++] = p;
            }
            // Two neighbours can never both lose, so unlinking one by one is safe:
            // every loser's prv and nxt are players who stay.
            candLen = 0;
            for (int i = 0; i < lose; i++) {
                int p = losers[i];
                gone[p] = rnd;
                int left = prv[p], right = nxt[p];
                nxt[left] = right;
                prv[right] = left;  // viz: out
                alive--;
                cand[candLen++] = left;
                cand[candLen++] = right;
            }
        }
        return Arrays.copyOfRange(gone, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] score = new int[n + 1];
            for (int i = 1; i <= n; i++) score[i] = in.nextInt();
            int[] gone = knockoutRounds(n, score);
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(gone[i]);
            }
            out.append('\n');
        }
        System.out.print(out);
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

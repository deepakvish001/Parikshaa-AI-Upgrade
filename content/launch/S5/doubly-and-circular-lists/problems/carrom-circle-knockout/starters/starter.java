import java.io.*;
import java.util.*;

public class Main {
    // Players 1..n sit in a circle; score[p] is player p's score (score[0] is unused).
    // Return n numbers: the round in which each player left, 0 if never.
    // Hint: a circular doubly linked list (nxt[p], prv[p]); only the neighbours of the
    // players who left can leave in the next round.
    static int[] knockoutRounds(int n, int[] score) {
        // TODO: your code here
        return new int[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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

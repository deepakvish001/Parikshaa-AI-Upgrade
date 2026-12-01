import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: a queue of tickets (player, stamp) as two parallel rings who[] and tag[] of q + 1 slots,
    // and stampOf[x] = the stamp of x's current ticket (0 if x is not in the line).
    static int[] who, tag;
    static int head = 0, size = 0, cap;
    static int[] stampOf = new int[100001];
    static int clockNow = 0;

    // Player x joins at the back of the turn order.
    static void joinPlayer(int x) {
        // TODO: your code here
    }

    // Player x leaves the line (x is in the line). Must not search the line.
    static void leavePlayer(int x) {
        // TODO: your code here
    }

    // The front player plays one turn and goes to the back. Return them, or -1 if the line is empty.
    static int takeTurn() {
        // TODO: your code here
        return -1;
    }

    // Return the player whose turn is next, or -1 if the line is empty.
    static int nextPlayer() {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

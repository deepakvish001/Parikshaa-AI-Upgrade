import java.io.*;
import java.util.*;

public class Main {
    static int r, c, size;
    static int[] moves, queue;
    static char[] flat;
    static final int[] DR = {-1, 0, 1, 0}, DC = {0, 1, 0, -1};

    static void go(int cell, int d, int made) {
        int a = cell / c + DR[d], b = cell % c + DC[d];
        if (a < 0 || b < 0 || a >= r || b >= c || flat[a * c + b] == '#') return;
        int key = (a * c + b) * 4 + d;
        if (moves[key] >= 0) return;
        moves[key] = made;
        queue[size++] = key;  // viz: push
    }

    static int fewestMoves(String[] grid) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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

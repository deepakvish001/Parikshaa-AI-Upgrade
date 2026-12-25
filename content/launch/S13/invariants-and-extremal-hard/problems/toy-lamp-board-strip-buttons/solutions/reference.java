import java.io.*;
import java.util.*;

public class Main {
    // board holds R strings of 0 and 1. Return the fewest lit lamps.
    static int fewestLit(int a, int b, String[] board) {
        boolean rowsShort = b <= a;
        int shortSide = Math.min(a, b), longSide = Math.max(a, b);
        int[] line = new int[longSide];
        for (int i = 0; i < board.length; i++) {
            for (int j = 0; j < board[i].length(); j++) {
                if (board[i].charAt(j) != '1') continue;
                if (rowsShort) line[j % a] ^= 1 << (i % b);
                else line[i % b] ^= 1 << (j % a);
            }
        }
        int[] cost = new int[1 << shortSide];
        for (int x = 0; x < cost.length; x++) {
            int c = Integer.bitCount(x);
            cost[x] = Math.min(c, shortSide - c);
        }
        int best = shortSide * longSide;
        for (int flipped = 0; flipped < cost.length; flipped++) {
            int lit = 0;
            for (int x : line) lit += cost[flipped ^ x];
            best = Math.min(best, lit);  // viz: try
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt();
        in.nextInt();
        int a = in.nextInt(), b = in.nextInt();
        String[] board = new String[R];
        for (int i = 0; i < R; i++) board[i] = in.next();
        System.out.println(fewestLit(a, b, board));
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

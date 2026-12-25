import java.io.*;
import java.util.*;

public class Main {
    // nim product of two numbers below 256; half starts at 4
    static int product(int a, int b, int half) {
        if (a < 2 || b < 2) return a * b;
        int mask = (1 << half) - 1;
        int high = product(a >> half, b >> half, half / 2);
        int low = product(a & mask, b & mask, half / 2);
        int cross = product((a >> half) ^ (a & mask), (b >> half) ^ (b & mask), half / 2);
        return ((cross ^ low) << half) ^ low ^ product(high, 1 << (half - 1), half / 2);
    }

    // a to the power 254
    static int inverse(int a) {
        int result = 1;
        for (int i = 0; i < 7; i++) {
            a = product(a, a, 4);
            result = product(result, a, 4);
        }
        return result;
    }

    // board[r].charAt(c) is '#' (black) or '.' (white). Return the number of winning first moves.
    static int winningMoves(int h, int w, String[] board) {
        int total = 0;
        for (int r = 1; r <= h; r++)
            for (int c = 1; c <= w; c++)
                if (board[r - 1].charAt(c - 1) == '#') total ^= product(r & -r, c & -c, 4);
        if (total == 0) return 0;
        int[] gray = new int[256], back = new int[256], partner = new int[256];
        for (int x = 0; x < 256; x++) {
            gray[x] = x ^ (x >> 1);
            back[gray[x]] = x;
        }
        for (int d = 1; d < 256; d++) partner[d] = product(total, inverse(d), 4);
        int moves = 0;
        for (int r = 1; r <= h; r++) {
            int[] needed = new int[r];
            for (int s = 0; s < r; s++) needed[s] = partner[gray[r] ^ gray[s]];
            for (int c = 1; c <= w; c++) {
                if (board[r - 1].charAt(c - 1) != '#') continue;
                int ways = 0;
                for (int v : needed) if (back[gray[c] ^ v] < c) ways++;
                moves += ways;  // viz: tile
            }
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt();
        String[] board = new String[h];
        for (int i = 0; i < h; i++) board[i] = in.next();
        System.out.println(winningMoves(h, w, board));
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

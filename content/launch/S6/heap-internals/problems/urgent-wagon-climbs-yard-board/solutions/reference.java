import java.io.*;
import java.util.*;

public class Main {
    // board has room for one more value; n values are filled. Add x and return its slot number.
    static int addWagon(int[] board, int n, int x) {
        board[n] = x;
        int i = n;
        while (i > 0 && board[(i - 1) / 2] > board[i]) {
            int above = (i - 1) / 2;
            int held = board[i]; board[i] = board[above]; board[above] = held;  // viz: swap
            i = above;  // viz: at
        }
        return i + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] board = new int[n + 1];
        for (int i = 0; i < n; i++) board[i] = in.nextInt();
        System.out.println(addWagon(board, n, x));
        StringBuilder out = new StringBuilder();
        for (int v : board) out.append(v).append(' ');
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

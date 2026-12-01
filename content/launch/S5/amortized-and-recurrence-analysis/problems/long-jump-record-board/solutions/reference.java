import java.io.*;
import java.util.*;

public class Main {
    // The record board is a stack on an array of size n: board[0..top-1], the top is the newest entry.
    // From bottom to top the entries always get strictly smaller.
    static int[] board;
    static int top = 0;

    // Remove every entry on top that is not longer than h, write h on top,
    // and return how many entries were removed.
    static int addJump(int h) {
        int removed = 0;
        while (top > 0 && board[top - 1] <= h) {
            top--;
            removed++;  // viz: remove
        }
        board[top++] = h;  // viz: write
        return removed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        board = new int[n];
        long total = 0;
        int most = 0;
        for (int i = 0; i < n; i++) {
            int r = addJump(in.nextInt());
            total += r;
            most = Math.max(most, r);
        }
        System.out.println(total + " " + most + " " + top);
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

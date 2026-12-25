import java.io.*;
import java.util.*;

public class Main {
    static String[] board;
    static int asked = 0;

    // the colour of the bead in row r, column c
    static char ask(int r, int c) {
        if (asked == 3 * board.length + 10) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        asked++;
        return board[r - 1].charAt(c - 1);
    }


    // Return {r, c, t}. Call ask(r, c) at most 3n + 10 times.
    static int[] findTriangle(int n) {
        // TODO: your code here
        return new int[] {0, 0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        board = new String[n];
        for (int i = 0; i < n; i++) board[i] = in.next();
        int[] answer = findTriangle(n);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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

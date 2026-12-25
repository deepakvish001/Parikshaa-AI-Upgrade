import java.io.*;
import java.util.*;

public class Main {
    // Return a longest string with at most a 'a', b 'b', c 'c' and no three equal letters in a row.
    static String longestBoard(int a, int b, int c) {
        int[] left = {a, b, c};
        StringBuilder board = new StringBuilder();
        while (true) {
            int pick = -1;
            for (int i = 0; i < 3; i++) {
                int m = board.length();
                boolean blocked = m >= 2 && board.charAt(m - 1) == 'a' + i && board.charAt(m - 2) == 'a' + i;
                if (left[i] > 0 && !blocked && (pick < 0 || left[i] > left[pick])) pick = i;
            }
            if (pick < 0) break;
            board.append((char) ('a' + pick));  // viz: add
            left[pick]--;
        }
        return board.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        int c = in.nextInt();
        System.out.println(longestBoard(a, b, c));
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

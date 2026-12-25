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

    static char[][] seen;

    static char colour(int r, int c) {
        if (seen[r][c] == 0) seen[r][c] = ask(r, c);
        return seen[r][c];
    }

    // is the number of red-green threads on this straight line odd?
    static boolean doors(int r1, int c1, int r2, int c2) {
        int n = seen.length - 1;
        if (r1 == 1 && r2 == 1) return colour(r1, c1) != colour(r2, c2);
        if ((r1 == n && r2 == n) || (c1 == 1 && c2 == 1) || (c1 == n && c2 == n)) return false;
        boolean odd = false;
        while (r1 != r2 || c1 != c2) {
            char now = colour(r1, c1);
            if (r1 < r2) r1++;
            else c1++;
            char then = colour(r1, c1);
            if (now != then && now != 'B' && then != 'B') odd = !odd;
        }
        return odd;
    }

    // a part is {top, left, bottom, right}
    static boolean oddRim(int[] p) {
        return doors(p[0], p[1], p[0], p[3]) ^ doors(p[2], p[1], p[2], p[3])
            ^ doors(p[0], p[1], p[2], p[1]) ^ doors(p[0], p[3], p[2], p[3]);
    }

    // Return {r, c, t}. Call ask(r, c) at most 3n + 10 times.
    static int[] findTriangle(int n) {
        seen = new char[n + 1][n + 1];
        int[] part = {1, 1, n, n};
        while (Math.max(part[2] - part[0], part[3] - part[1]) > 1) {
            int[] one = part.clone(), two = part.clone();
            if (part[3] - part[1] >= part[2] - part[0]) one[3] = two[1] = (part[1] + part[3]) / 2;
            else one[2] = two[0] = (part[0] + part[2]) / 2;
            part = oddRim(one) ? one : two;  // viz: cut
        }
        int r = part[0], c = part[1];
        char x = colour(r, c), y = colour(r, c + 1), z = colour(r + 1, c + 1);
        return new int[] {r, c, x != y && y != z && x != z ? 1 : 2};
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

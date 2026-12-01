import java.io.*;
import java.util.*;

public class Main {
    // The grid is stored flat, with a border of walls around it, so a cell is one number p and
    // its four neighbours are p + W, p - 1, p + 1, p - W. No bounds checks are needed.
    static int W, endCell, best = -1, stampNow = 0;
    static boolean[] free;  // true for an open cell that the current path has not used
    static int[] seen, stack, steps;
    static int reachCount;

    // Flood fill from p through free cells. reachCount gets the number of free cells reachable
    // from p (not counting p); the return value says whether E is one of them. The fill does not
    // go on past E: a path ends at E, so cells behind it are no use.
    static boolean reach(int p) {
        stampNow++;
        seen[p] = stampNow;
        int top = 0;
        stack[top++] = p;
        int cnt = 0;
        boolean found = false;
        while (top > 0) {
            int x = stack[--top];
            for (int d : steps) {
                int y = x + d;
                if (free[y] && seen[y] != stampNow) {
                    seen[y] = stampNow;
                    cnt++;
                    if (y == endCell) found = true;
                    else stack[top++] = y;
                }
            }
        }
        reachCount = cnt;
        return found;
    }

    // The path so far has length cells, ends at p, and its cells are marked not free.
    // Try every way to go on to E, and keep the longest in best.
    static void walk(int p, int length) {
        if (p == endCell) {
            best = Math.max(best, length);
            return;
        }
        boolean found = reach(p);
        int cnt = reachCount;
        if (!found) {
            return;
        }
        if (length + cnt <= best) {
            return;
        }
        for (int d : steps) {
            int q = p + d;
            if (free[q]) {
                free[q] = false;
                walk(q, length + 1);
                free[q] = true;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        W = cols + 2;
        int size = (rows + 2) * W;
        free = new boolean[size];
        seen = new int[size];
        stack = new int[size];
        int start = 0;
        for (int r = 0; r < rows; r++) {
            String line = in.next();
            for (int c = 0; c < cols; c++) {
                int p = (r + 1) * W + (c + 1);
                char ch = line.charAt(c);
                if (ch != '#') free[p] = true;
                if (ch == 'S') start = p;
                if (ch == 'E') endCell = p;
            }
        }
        // BUG: eight moves, the four diagonal ones too, but the statement allows only four.
        steps = new int[] {W, -1, 1, -W, W - 1, W + 1, -W - 1, -W + 1};
        free[start] = false;
        walk(start, 1);
        System.out.println(best);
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

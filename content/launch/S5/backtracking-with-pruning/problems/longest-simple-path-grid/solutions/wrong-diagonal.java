import java.io.*;
import java.util.*;

public class Main {
    // The grid with a border of walls, as one flat array: cell (i, j) is at (i + 1) * w + (j + 1).
    static int w, startCell, endCell, best, stampNow;
    static boolean[] freeCell;
    static int[] colourOf, mark, steps, stack;
    static int[] count = new int[2];

    // Flood fill from p over free cells not on the path: how many of each colour, and is E reached?
    static boolean bound(int p) {
        stampNow++;
        mark[p] = stampNow;
        int top = 0;
        stack[top++] = p;
        count[0] = count[1] = 0;
        boolean reachEnd = false;
        while (top > 0) {
            int q = stack[--top];
            for (int d : steps) {
                int x = q + d;
                if (freeCell[x] && mark[x] != stampNow) {
                    mark[x] = stampNow;
                    count[colourOf[x]]++;
                    if (x == endCell) reachEnd = true;
                    stack[top++] = x;
                }
            }
        }
        return reachEnd;
    }

    // The path ends at p and has length cells; p is not marked yet.
    static void walk(int p, int length) {
        if (p == endCell) {
            if (length > best) best = length;
            return;
        }
        boolean reachEnd = bound(p);
        // Prune 1: E is cut off, so this path can never finish.
        if (!reachEnd) return;
        // Prune 2: even using every reachable cell, the path cannot beat best.
        // The next cells alternate colours, starting with the colour other than p's.
        int other = count[1 - colourOf[p]], same = count[colourOf[p]];
        int more = Math.min(other, same + 1) + Math.min(same, other);
        if ((more % 2 == 1) != (colourOf[endCell] != colourOf[p])) more--;
        if (length + more <= best) return;
        freeCell[p] = false;  // choose: mark p as used
        for (int d : steps)
            if (freeCell[p + d]) walk(p + d, length + 1);  // explore
        freeCell[p] = true;  // unchoose
    }

    static int longestPath(String[] rows) {
        int r = rows.length, c = rows[0].length();
        w = c + 2;
        int size = (r + 2) * w;
        freeCell = new boolean[size];
        colourOf = new int[size];
        mark = new int[size];
        stack = new int[size];
        stampNow = 0;
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                int p = (i + 1) * w + (j + 1);
                char ch = rows[i].charAt(j);
                freeCell[p] = ch != '#';
                colourOf[p] = (i + j) % 2;
                if (ch == 'S') startCell = p;
                if (ch == 'E') endCell = p;
            }
        // BUG: also moves diagonally, which the rules do not allow.
        steps = new int[] {-w, w, -1, 1, -w - 1, -w + 1, w - 1, w + 1};
        best = -1;
        walk(startCell, 1);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt(), c = in.nextInt();
            String[] rows = new String[r];
            for (int i = 0; i < r; i++) rows[i] = in.next();
            out.append(longestPath(rows)).append('\n');
        }
        System.out.print(out);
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

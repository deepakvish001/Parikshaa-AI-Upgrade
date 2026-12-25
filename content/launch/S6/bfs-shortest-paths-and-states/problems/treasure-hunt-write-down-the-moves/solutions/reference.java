import java.io.*;
import java.util.*;

public class Main {
    // grid holds the rows. Return the string of moves, or "-1".
    static String treasureMoves(String[] grid) {
        int r = grid.length, c = grid[0].length();
        String flat = String.join("", grid);
        int start = flat.indexOf('S'), end = flat.indexOf('T');
        int[] d = new int[r * c], queue = new int[r * c];
        Arrays.fill(d, -1);
        d[end] = 0;
        queue[0] = end;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int u = queue[head], i = u / c, j = u % c;
            int[] to = {i + 1 < r ? u + c : -1, i > 0 ? u - c : -1, j + 1 < c ? u + 1 : -1, j > 0 ? u - 1 : -1};
            for (int v : to) {
                if (v >= 0 && d[v] < 0 && flat.charAt(v) != '#') {
                    d[v] = d[u] + 1;
                    queue[tail++] = v;
                }
            }
        }
        if (d[start] < 0) return "-1";
        int at = start;
        StringBuilder moves = new StringBuilder();
        while (at != end) {
            int i = at / c, j = at % c;
            int[] to = {i + 1 < r ? at + c : -1, j > 0 ? at - 1 : -1, j + 1 < c ? at + 1 : -1, i > 0 ? at - c : -1};
            for (int k = 0; k < 4; k++) {
                int v = to[k];
                if (v >= 0 && d[v] == d[at] - 1) {
                    moves.append("DLRU".charAt(k));  // viz: move
                    at = v;
                    break;
                }
            }
        }
        return moves.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(treasureMoves(grid));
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

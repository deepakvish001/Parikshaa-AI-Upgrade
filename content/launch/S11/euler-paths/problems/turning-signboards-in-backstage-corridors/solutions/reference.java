import java.io.*;
import java.util.*;

public class Main {
    // corridor i goes from door from[i] to door to[i], for i = 1..m. Return the corridor of each move in times.
    static int[] signboardWalk(int n, int[] from, int[] to, long[] times) {
        int m = from.length - 1;
        int[] degree = new int[n + 1];
        for (int i = 1; i <= m; i++) degree[from[i]]++;
        int[][] exits = new int[n + 1][];
        for (int u = 1; u <= n; u++) exits[u] = new int[degree[u]];
        int[] filled = new int[n + 1];
        for (int i = 1; i <= m; i++) exits[from[i]][filled[from[i]]++] = i;
        int[] board = new int[n + 1];
        int[] last = new int[m + 1];
        Arrays.fill(last, -1);
        int[] moves = new int[1024];
        int door = 1, first = 0, step = 0;
        while (step - first < m) {
            int at = board[door];
            int c = exits[door][at];
            board[door] = at + 1 < degree[door] ? at + 1 : 0;
            if (last[c] >= first) first = last[c] + 1;
            last[c] = step;
            if (step == moves.length) moves = Arrays.copyOf(moves, 2 * step);
            moves[step++] = c;  // viz: move
            door = to[c];
        }
        int[] out = new int[times.length];
        for (int k = 0; k < times.length; k++) {
            long i = times[k] - 1;
            if (i >= step) i = first + (i - first) % m;
            out[k] = moves[(int) i];
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int q = in.nextInt();
        int[] from = new int[m + 1];
        int[] to = new int[m + 1];
        for (int i = 1; i <= m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        long[] times = new long[q];
        for (int i = 0; i < q; i++) times[i] = in.nextLong();
        StringBuilder text = new StringBuilder();
        for (int c : signboardWalk(n, from, to, times)) text.append(c).append(' ');
        System.out.println(text.toString().trim());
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

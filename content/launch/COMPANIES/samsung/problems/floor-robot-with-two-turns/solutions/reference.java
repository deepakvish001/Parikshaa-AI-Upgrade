import java.io.*;
import java.util.*;

public class Main {
    // Return {row, column, direction 0..3 for N E S W, turns}.
    static long[] robotReport(String[] grid, long t) {
        int R = grid.length, C = grid[0].length();
        char[] flat = String.join("", grid).toCharArray();
        int cell = String.join("", grid).indexOf('S'), face = 1, side = 0;
        int[] seen = new int[R * C * 8], states = new int[R * C * 8 + 1];
        long[] turns = new long[R * C * 8 + 2];
        java.util.Arrays.fill(seen, -1);
        int now = 0, key = 0;
        int[] dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};
        while (true) {
            key = cell * 8 + face * 2 + side;
            if (now == t || seen[key] >= 0) break;
            seen[key] = now;
            states[now] = key;
            int nr = cell / C + dr[face], nc = cell % C + dc[face];
            long made = turns[now];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || flat[nr * C + nc] == '#') {
                face = (face + (side == 0 ? 1 : 3)) % 4;  // viz: turn
                side ^= 1;
                made++;
            } else {
                cell = nr * C + nc;  // viz: move
                if (flat[cell] == '*') side ^= 1;
            }
            turns[++now] = made;
        }
        long total = turns[now];
        if (now < t) {
            int first = seen[key], len = now - first;
            long rounds = (t - first) / len;
            int rest = (int) ((t - first) % len);
            total = turns[first + rest] + rounds * (turns[now] - turns[first]);
            key = states[first + rest];
        }
        cell = key / 8;
        return new long[] {cell / C + 1, cell % C + 1, key % 8 / 2, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt();
        long t = in.nextLong();
        String[] grid = new String[R];
        for (int i = 0; i < R; i++) grid[i] = in.next();
        long[] a = robotReport(grid, t);
        System.out.println(a[0] + " " + a[1] + " " + "NESW".charAt((int) a[2]) + " " + a[3]);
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

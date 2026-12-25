import java.io.*;
import java.util.*;

public class Main {
    static int best;

    static void swim(String[] reef, boolean[][] used, int i, int j, int left, int got) {
        int rows = reef.length, cols = reef[0].length();
        got += reef[i].charAt(j) - '0';  // viz: swim
        if (i == rows - 1 && j == cols - 1) {
            best = Math.max(best, got);
            return;
        }
        used[i][j] = true;
        int[] di = {0, 1, 0, -1}, dj = {1, 0, -1, 0};
        for (int d = 0; d < 4; d++) {
            int a = i + di[d], b = j + dj[d];
            if (a < 0 || a >= rows || b < 0 || b >= cols || used[a][b] || reef[a].charAt(b) == '#') continue;
            if (rows - 1 - a + cols - 1 - b <= left - 1) swim(reef, used, a, b, left - 1, got);
        }
        used[i][j] = false;
    }

    // reef holds the rows. Return the most pearls, or -1.
    static int mostPearls(String[] reef, int t) {
        int rows = reef.length, cols = reef[0].length();
        best = -1;
        if (rows - 1 + cols - 1 <= t) swim(reef, new boolean[rows][cols], 0, 0, t, 0);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), t = in.nextInt();
        String[] reef = new String[r];
        for (int i = 0; i < r; i++) reef[i] = in.next();
        System.out.println(mostPearls(reef, t));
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] placeCrates(String[] grid) {
        final int MOD = 1000000007;
        int w = grid[0].length(), size = 1 << (2 * w);
        int[] best = new int[size], ways = new int[size], nb = new int[size], nw = new int[size];
        Arrays.fill(best, -1);
        best[0] = 0;
        ways[0] = 1;
        for (String row : grid) {
            for (int c = 0; c < w; c++) {
                int shift = 2 * c;
                Arrays.fill(nb, -1);
                for (int state = 0; state < size; state++) {
                    if (best[state] < 0) continue;
                    int above = state >> shift & 3;
                    int left = c > 0 ? state >> (shift - 2) & 3 : 0;
                    int cleared = state & ~(3 << shift);
                    int choices = 1;
                    if (row.charAt(c) == '.' && above != 2 && left != 2 && !(above > 0 && left > 0)) choices = 2;
                    for (int pick = 0; pick < choices; pick++) {
                        int key = cleared, total = best[state] + pick;
                        if (pick == 1) key = left > 0 ? (cleared & ~(3 << (shift - 2))) | (10 << (shift - 2)) : cleared | ((above > 0 ? 2 : 1) << shift);
                        if (nb[key] < total) { nb[key] = total; nw[key] = ways[state]; }
                        else if (nb[key] == total) nw[key] = (nw[key] + ways[state]) % MOD;
                    }
                }
                int[] t = best; best = nb; nb = t;
                t = ways; ways = nw; nw = t;  // viz: cell
            }
        }
        int top = 0, total = 0;
        for (int x : best) top = Math.max(top, x);
        for (int state = 0; state < size; state++)
            if (best[state] == top) total = (total + ways[state]) % MOD;
        return new int[] {top, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt();
        in.nextInt();
        String[] grid = new String[h];
        for (int i = 0; i < h; i++) grid[i] = in.next();
        int[] answer = placeCrates(grid);
        System.out.println(answer[0] + " " + answer[1]);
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

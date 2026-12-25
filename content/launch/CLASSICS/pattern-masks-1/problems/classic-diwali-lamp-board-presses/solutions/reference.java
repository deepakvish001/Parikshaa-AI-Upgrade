import java.io.*;
import java.util.*;

public class Main {
    // grid holds r strings of 0 and 1. Return the fewest presses, or -1.
    static int fewestPresses(String[] grid) {
        int r = grid.length, c = grid[0].length(), n = r * c;
        int start = 0;
        int[] effect = new int[1 << n];
        for (int cell = 0; cell < n; cell++) {
            int y = cell / c, x = cell % c;
            if (grid[y].charAt(x) == '1') start |= 1 << cell;
            int flip = 1 << cell;
            if (y > 0) flip |= 1 << (cell - c);
            if (y < r - 1) flip |= 1 << (cell + c);
            if (x > 0) flip |= 1 << (cell - 1);
            if (x < c - 1) flip |= 1 << (cell + 1);
            for (int s = 0; s < (1 << cell); s++) effect[s | (1 << cell)] = effect[s] ^ flip;  // viz: cell
        }
        int best = -1;
        for (int s = 0; s < (1 << n); s++) {
            if (effect[s] == start) {
                int used = Integer.bitCount(s);
                if (best < 0 || used < best) best = used;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(fewestPresses(grid));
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

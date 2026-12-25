import java.io.*;
import java.util.*;

public class Main {
    // grid holds r strings of length c. Return the fewest steps, or -1.
    static int fewestSteps(String[] grid) {
        int width = grid[0].length() + 2;
        String wall = "#".repeat(width);
        StringBuilder text = new StringBuilder(wall);
        for (String row : grid) text.append('#').append(row).append('#');
        text.append(wall);
        char[] cells = text.toString().toCharArray();
        int total = 0, start = 0;
        for (int i = 0; i < cells.length; i++) {
            if (cells[i] >= 'a' && cells[i] <= 'f') total++;
            if (cells[i] == '@') start = i;
        }
        int full = (1 << total) - 1;
        if (full == 0) return 0;
        boolean[] seen = new boolean[cells.length * 64];
        seen[start * 64] = true;
        int[] frontier = new int[cells.length * 64];
        int[] following = new int[cells.length * 64];
        frontier[0] = start * 64;
        int size = 1, steps = 0;
        int[] moves = {-1, 1, -width, width};
        while (size > 0) {
            steps++;
            int added = 0;
            for (int i = 0; i < size; i++) {
                int pos = frontier[i] / 64, keys = frontier[i] % 64;
                for (int d : moves) {
                    int p = pos + d;
                    char ch = cells[p];
                    if (ch == '#') continue;
                    int have = keys;
                    if (ch >= 'a' && ch <= 'f') have |= 1 << (ch - 'a');
                    else if (ch >= 'A' && ch <= 'F' && (keys >> (ch - 'A') & 1) == 0) continue;
                    if (seen[p * 64 + have]) continue;
                    if (have == full) return steps;
                    seen[p * 64 + have] = true;
                    following[added++] = p * 64 + have;
                }
            }
            int[] swap = frontier;
            frontier = following;  // viz: level
            following = swap;
            size = added;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(fewestSteps(grid));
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

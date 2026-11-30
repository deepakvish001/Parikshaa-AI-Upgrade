import java.io.*;
import java.util.*;

public class Main {
    static final int[] DI = {-1, 1, 0, 0};  // up, down, left, right: side neighbours only
    static final int[] DJ = {0, 0, -1, 1};

    static boolean traceFrom(char[][] grid, String word, int k, int i, int j) {
        // Off the board, a wrong letter, or a cell already on the trail ('#' matches no letter): no trail here.
        if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || grid[i][j] != word.charAt(k)) return false;
        // Base case: the last letter matched, so the whole word is traced.
        if (k == word.length() - 1) {
            return true;  // viz: done
        }
        char keep = grid[i][j];
        grid[i][j] = '#';  // viz: mark
        boolean ok = false;
        for (int d = 0; d < 4 && !ok; d++) ok = traceFrom(grid, word, k + 1, i + DI[d], j + DJ[d]);
        // Unchoose: give the cell its letter back, so later starts and later words see the real grid.
        grid[i][j] = keep;  // viz: undo
        return ok;
    }

    static boolean hasTrail(char[][] grid, String word, int[] have) {
        // Prune before searching: if the word needs a letter more times than the grid has it, say no at once.
        int[] need = new int[26];
        for (int x = 0; x < word.length(); x++) need[word.charAt(x) - 'a']++;
        for (int x = 0; x < 26; x++)
            if (need[x] > have[x]) return false;
        for (int i = 0; i < grid.length; i++)
            for (int j = 0; j < grid[0].length; j++)
                if (traceFrom(grid, word, 0, i, j)) return true;
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int q = in.nextInt();
        char[][] grid = new char[r][];
        int[] have = new int[26];
        for (int i = 0; i < r; i++) {
            grid[i] = in.next().toCharArray();
            for (char ch : grid[i]) have[ch - 'a']++;
        }
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) out.append(hasTrail(grid, in.next(), have) ? "YES\n" : "NO\n");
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

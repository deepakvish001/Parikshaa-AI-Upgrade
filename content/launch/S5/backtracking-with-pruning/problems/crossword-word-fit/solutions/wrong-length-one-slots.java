import java.io.*;
import java.util.*;

public class Main {
    static char[][] grid;                 // '+' wall, '-' empty slot cell, or a letter already written
    static List<int[][]> slots = new ArrayList<>();  // each slot: its cells {r, c}, in reading order
    static String[] words;
    static boolean[] used;                // used[i] is true when words[i] is already in some slot

    // Bug: every run of non-wall cells counts as a slot, also runs of length 1, so a crossing
    // cell gets an extra one-letter "slot" that no word can fill.
    static void findSlots(int rows, int cols) {
        slots.clear();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols;) {
                if (grid[r][c] == '+') { c++; continue; }
                int start = c;
                while (c < cols && grid[r][c] != '+') c++;
                if (c - start >= 1) {
                    int[][] s = new int[c - start][];
                    for (int x = start; x < c; x++) s[x - start] = new int[]{r, x};
                    slots.add(s);
                }
            }
        for (int c = 0; c < cols; c++)
            for (int r = 0; r < rows;) {
                if (grid[r][c] == '+') { r++; continue; }
                int start = r;
                while (r < rows && grid[r][c] != '+') r++;
                if (r - start >= 1) {
                    int[][] s = new int[r - start][];
                    for (int y = start; y < r; y++) s[y - start] = new int[]{y, c};
                    slots.add(s);
                }
            }
    }

    // Slots 0 .. k - 1 hold a word each. Put unused words into slots k, k + 1, ...
    // Return true when every slot is filled (the grid is then left filled in).
    static boolean fillSlots(int k) {
        if (k == slots.size()) return true;
        int[][] cells = slots.get(k);
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            if (used[i] || word.length() != cells.length) continue;
            // The word fits if every cell is empty or already holds the same letter.
            boolean fits = true;
            for (int j = 0; j < cells.length && fits; j++) {
                char ch = grid[cells[j][0]][cells[j][1]];
                if (ch != '-' && ch != word.charAt(j)) fits = false;
            }
            if (!fits) continue;
            // Choose: write the letters into the empty cells only, and remember which ones.
            List<int[]> wrote = new ArrayList<>();
            for (int j = 0; j < cells.length; j++) {
                int r = cells[j][0], c = cells[j][1];
                if (grid[r][c] == '-') {
                    grid[r][c] = word.charAt(j);
                    wrote.add(cells[j]);
                }
            }
            used[i] = true;
            if (fillSlots(k + 1)) return true;
            // Unchoose: clear only the cells this word wrote; crossing letters stay.
            used[i] = false;
            for (int[] cell : wrote) grid[cell[0]][cell[1]] = '-';
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int rows = in.nextInt(), cols = in.nextInt(), k = in.nextInt();
            grid = new char[rows][];
            for (int r = 0; r < rows; r++) grid[r] = in.next().toCharArray();
            words = new String[k];
            for (int i = 0; i < k; i++) words[i] = in.next();
            used = new boolean[k];
            findSlots(rows, cols);
            fillSlots(0);
            for (char[] row : grid) out.append(row).append('\n');
        }
        System.out.print(out);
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

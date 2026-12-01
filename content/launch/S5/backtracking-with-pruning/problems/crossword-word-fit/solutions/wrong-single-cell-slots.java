import java.io.*;
import java.util.*;

public class Main {
    static int rows, cols;
    static char[][] grid;
    static String[] words;
    static boolean[] used;
    // Each slot is {r, c, dr, dc, len}.
    static List<int[]> slots = new ArrayList<>();

    // Every maximal run of '-', across and down.
    // BUG: a run of length 1 is counted as a slot too, so there are more slots than words.
    static void findSlots() {
        int[][] dirs = {{0, 1}, {1, 0}};
        for (int[] d : dirs) {
            int dr = d[0], dc = d[1];
            for (int r = 0; r < rows; r++)
                for (int c = 0; c < cols; c++) {
                    if (grid[r][c] != '-') continue;
                    int pr = r - dr, pc = c - dc;
                    if (pr >= 0 && pc >= 0 && grid[pr][pc] == '-') continue;  // not the first cell of its run
                    int len = 0;
                    while (r + dr * len < rows && c + dc * len < cols && grid[r + dr * len][c + dc * len] == '-') len++;
                    if (len >= 1) slots.add(new int[] {r, c, dr, dc, len});
                }
        }
    }

    // Do slots a and b share a cell?
    static boolean crosses(int[] a, int[] b) {
        for (int i = 0; i < a[4]; i++)
            for (int j = 0; j < b[4]; j++)
                if (a[0] + a[2] * i == b[0] + b[2] * j && a[1] + a[3] * i == b[1] + b[3] * j) return true;
        return false;
    }

    // Most constrained first: the longest slot, then always the slot that crosses the most slots
    // already chosen (ties: the longer one, then the first found). Each crossing fixes a letter.
    static void orderSlots() {
        List<int[]> ordered = new ArrayList<>(), left = new ArrayList<>(slots);
        while (!left.isEmpty()) {
            int best = -1, bestCross = -1, bestLen = -1;
            for (int idx = 0; idx < left.size(); idx++) {
                int cross = 0;
                for (int[] t : ordered) if (crosses(left.get(idx), t)) cross++;
                if (cross > bestCross || (cross == bestCross && left.get(idx)[4] > bestLen)) {
                    best = idx;
                    bestCross = cross;
                    bestLen = left.get(idx)[4];
                }
            }
            ordered.add(left.remove(best));
        }
        slots = ordered;
    }

    // Every cell of the slot is still empty or already holds the same letter.
    static boolean fits(String word, int r, int c, int dr, int dc) {
        for (int j = 0; j < word.length(); j++) {
            char ch = grid[r + dr * j][c + dc * j];
            if (ch != '-' && ch != word.charAt(j)) return false;
        }
        return true;
    }

    // Slots 0..i-1 are filled. Fill slots i, i+1, ... and return true when the whole grid is filled.
    static boolean fillSlot(int i) {
        if (i == slots.size()) return true;
        int[] s = slots.get(i);
        int r = s[0], c = s[1], dr = s[2], dc = s[3], len = s[4];
        for (int w = 0; w < words.length; w++) {
            String word = words[w];
            if (used[w] || word.length() != len) continue;
            if (!fits(word, r, c, dr, dc)) continue;
            int[] wrote = new int[len];
            int count = 0;
            for (int j = 0; j < len; j++) {
                int rr = r + dr * j, cc = c + dc * j;
                if (grid[rr][cc] == '-') {
                    grid[rr][cc] = word.charAt(j);
                    wrote[count++] = rr * cols + cc;
                }
            }
            used[w] = true;
            if (fillSlot(i + 1)) return true;
            used[w] = false;
            for (int q = 0; q < count; q++) grid[wrote[q] / cols][wrote[q] % cols] = '-';
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        rows = in.nextInt();
        cols = in.nextInt();
        grid = new char[rows][];
        for (int r = 0; r < rows; r++) grid[r] = in.next().toCharArray();
        int k = in.nextInt();
        words = new String[k];
        for (int w = 0; w < k; w++) words[w] = in.next();
        used = new boolean[k];
        findSlots();
        orderSlots();
        fillSlot(0);
        StringBuilder out = new StringBuilder();
        for (char[] row : grid) out.append(row).append('\n');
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

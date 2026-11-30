public class Main {
    static int R, C;
    static int calls = 0;
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};

    // Can word[k..] be read starting at cell (r, c)? We mark cells in the char[][] itself.
    static boolean found(char[][] g, String word, int k, int r, int c) {
        calls++;
        if (r < 0 || r >= R || c < 0 || c >= C) return false;   // off the board
        if (g[r][c] != word.charAt(k)) return false;             // wrong letter (or '#': already used)
        if (k == word.length() - 1) return true;                 // last letter matched
        char keep = g[r][c];
        g[r][c] = '#';                                           // choose: mark as visited
        boolean ok = false;
        for (int d = 0; d < 4 && !ok; d++)
            ok = found(g, word, k + 1, r + DR[d], c + DC[d]);    // explore
        g[r][c] = keep;                                          // unchoose: unmark
        return ok;
    }

    static boolean exists(char[][] g, String word) {
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)
                if (found(g, word, 0, r, c)) return true;
        return false;
    }

    public static void main(String[] args) {
        String[] rows = {"CATS", "ROTE", "ANDS"};
        R = rows.length;
        C = rows[0].length();
        char[][] g = new char[R][];
        for (int r = 0; r < R; r++) g[r] = rows[r].toCharArray();
        for (String w : new String[] {"CAT", "TOTE", "CRAN", "SEES", "COAT", "NOTE"}) {
            calls = 0;
            boolean ok = exists(g, w);
            System.out.println(w + ": " + (ok ? "yes" : "no") + " (" + calls + " calls)");
        }
        System.out.println("grid after the search: " + new String(g[0]) + " " + new String(g[1]) + " " + new String(g[2]));
    }
}

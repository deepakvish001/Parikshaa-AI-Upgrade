public class Main {
    // 4 x 4 sudoku: digits 1..4, once in every row, column and 2 x 2 box. 0 = empty.
    static int[][] g = new int[4][4];
    static boolean[][] rowHas = new boolean[4][5], colHas = new boolean[4][5], boxHas = new boolean[4][5];
    static long calls, solutions;
    static int[][] answer = new int[4][4];

    static int box(int r, int c) { return (r / 2) * 2 + c / 2; }

    static boolean allowed(int r, int c, int d) { return !rowHas[r][d] && !colHas[c][d] && !boxHas[box(r, c)][d]; }

    static void put(int r, int c, int d, boolean on) {
        g[r][c] = on ? d : 0;
        rowHas[r][d] = colHas[c][d] = boxHas[box(r, c)][d] = on;
    }

    // smart = false: take the first empty cell. smart = true: take the empty cell with the fewest choices.
    static void solve(boolean smart) {
        calls++;
        int br = -1, bc = -1, best = 5;
        for (int r = 0; r < 4; r++)
            for (int c = 0; c < 4; c++) {
                if (g[r][c] != 0) continue;
                int options = 0;
                for (int d = 1; d <= 4; d++) if (allowed(r, c, d)) options++;
                if (br == -1 || (smart && options < best)) { br = r; bc = c; best = options; }
            }
        if (br == -1) {                       // no empty cell left: solved
            if (solutions++ == 0)
                for (int r = 0; r < 4; r++) answer[r] = g[r].clone();
            return;
        }
        for (int d = 1; d <= 4; d++) {
            if (!allowed(br, bc, d)) continue;
            put(br, bc, d, true);             // choose
            solve(smart);                     // explore
            put(br, bc, d, false);            // unchoose
        }
    }

    public static void main(String[] args) {
        int[][] start = {{0, 0, 0, 0}, {0, 4, 1, 0}, {2, 0, 0, 3}, {0, 0, 0, 0}};
        for (int smart = 0; smart <= 1; smart++) {
            rowHas = new boolean[4][5];
            colHas = new boolean[4][5];
            boxHas = new boolean[4][5];
            for (int r = 0; r < 4; r++)
                for (int c = 0; c < 4; c++) {
                    g[r][c] = 0;
                    if (start[r][c] != 0) put(r, c, start[r][c], true);
                }
            calls = solutions = 0;
            solve(smart == 1);
            System.out.println((smart == 1 ? "fewest choices first: " : "first empty cell: ") + solutions + " solution(s), " + calls + " calls");
        }
        for (int r = 0; r < 4; r++)
            System.out.println(answer[r][0] + " " + answer[r][1] + " " + answer[r][2] + " " + answer[r][3]);
    }
}

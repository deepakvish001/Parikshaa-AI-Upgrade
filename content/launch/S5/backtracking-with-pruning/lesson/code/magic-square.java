public class Main {
    // Cells 0..8, row by row. The 8 lines that must each add up to 15.
    static final int[][] LINES = {{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, {0, 3, 6},
                                  {1, 4, 7}, {2, 5, 8}, {0, 4, 8}, {2, 4, 6}};
    static int[] cell = new int[9];
    static boolean[] used = new boolean[10];
    static long calls, squares;
    static String first;

    // Every line that ends at cell k is now full: does each one add up to 15?
    static boolean linesOk(int k) {
        for (int[] L : LINES)
            if (L[2] == k && cell[L[0]] + cell[L[1]] + cell[L[2]] != 15) return false;
        return true;
    }

    static void fill(int k, boolean prune) {
        calls++;
        if (k == 9) {
            if (!prune)                                  // no pruning: check all 8 lines now
                for (int j = 0; j < 9; j++)
                    if (!linesOk(j)) return;
            squares++;
            if (first.isEmpty()) {
                StringBuilder sb = new StringBuilder();
                for (int j = 0; j < 9; j++) sb.append(cell[j]);
                first = sb.toString();
            }
            return;
        }
        for (int d = 1; d <= 9; d++) {
            if (used[d]) continue;
            cell[k] = d;
            if (prune && !linesOk(k)) continue;          // a full line is wrong: cut here
            used[d] = true;                              // choose
            fill(k + 1, prune);                          // explore
            used[d] = false;                             // unchoose
        }
    }

    public static void main(String[] args) {
        for (int p = 0; p <= 1; p++) {
            calls = squares = 0;
            first = "";
            fill(0, p == 1);
            System.out.println((p == 1 ? "check each line when it is full: " : "check only at the end: ")
                    + squares + " squares, " + calls + " calls");
        }
        System.out.println("first square: " + first.substring(0, 3) + " " + first.substring(3, 6) + " " + first.substring(6, 9));
    }
}

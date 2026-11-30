import java.util.*;

public class Main {
    static int n;
    static int[] colOf;                    // colOf[r] = the column of the queen in row r
    static boolean[] colUsed, d1, d2;      // d1 index r + c, d2 index r - c + n - 1
    static long solutions = 0;
    static boolean printBoards = false;

    static void place(int r) {
        if (r == n) {
            solutions++;
            if (printBoards) {
                for (int i = 0; i < n; i++) {
                    char[] row = new char[n];
                    Arrays.fill(row, '.');
                    row[colOf[i]] = 'Q';
                    System.out.println(new String(row));
                }
                System.out.println();
            }
            return;
        }
        for (int c = 0; c < n; c++) {
            if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;  // attacked: skip
            colOf[r] = c;
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;     // choose
            place(r + 1);                                           // explore
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;    // unchoose
        }
    }

    static long solve(int size, boolean show) {
        n = size;
        printBoards = show;
        solutions = 0;
        colOf = new int[n];
        colUsed = new boolean[n];
        d1 = new boolean[2 * n - 1];
        d2 = new boolean[2 * n - 1];
        place(0);
        return solutions;
    }

    public static void main(String[] args) {
        solve(4, true);
        for (int s = 1; s <= 8; s++)
            System.out.println("n = " + s + ": " + solve(s, false) + " solutions");
    }
}

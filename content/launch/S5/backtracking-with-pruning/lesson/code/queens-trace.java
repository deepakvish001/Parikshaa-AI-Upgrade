public class Main {
    static final int n = 4;
    static int[] colOf = new int[n];                 // -1 = no queen in this row yet
    static boolean[] colUsed = new boolean[n], d1 = new boolean[2 * n - 1], d2 = new boolean[2 * n - 1];
    static int calls = 0;

    static String board() {
        StringBuilder s = new StringBuilder("[");
        for (int r = 0; r < n; r++) s.append(r > 0 ? ", " : "").append(colOf[r] < 0 ? "-" : String.valueOf(colOf[r]));
        return s.append("]").toString();
    }

    // Place queens in rows r..n-1. Stop at the first full board.
    static boolean place(int r) {
        calls++;
        if (r == n) {
            System.out.println("solution: " + board());
            return true;
        }
        for (int c = 0; c < n; c++) {
            if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
            colOf[r] = c;
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;
            System.out.println("row " + r + " -> col " + c + ": " + board());
            if (place(r + 1)) return true;
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
            colOf[r] = -1;
        }
        System.out.println("row " + r + ": no safe column, go back");
        return false;
    }

    public static void main(String[] args) {
        java.util.Arrays.fill(colOf, -1);
        place(0);
        System.out.println("calls = " + calls);
    }
}

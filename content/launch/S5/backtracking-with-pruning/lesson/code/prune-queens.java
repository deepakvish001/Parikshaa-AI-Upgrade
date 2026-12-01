public class Main {
    static int n;
    static int[] colOf;
    static long calls, solutions;

    static boolean safeWithEarlier(int r) {   // does the queen in row r clash with rows 0..r-1?
        for (int i = 0; i < r; i++)
            if (colOf[i] == colOf[r] || Math.abs(colOf[i] - colOf[r]) == r - i) return false;
        return true;
    }

    // No pruning: fill every row, check the whole board only at the end.
    static void late(int r) {
        calls++;
        if (r == n) {
            boolean ok = true;
            for (int i = 1; i < n && ok; i++) ok = safeWithEarlier(i);
            if (ok) solutions++;
            return;
        }
        for (int c = 0; c < n; c++) {
            colOf[r] = c;
            late(r + 1);
        }
    }

    // Pruning: check the new queen at once, and never enter a bad branch.
    static void early(int r) {
        calls++;
        if (r == n) {
            solutions++;
            return;
        }
        for (int c = 0; c < n; c++) {
            colOf[r] = c;
            if (!safeWithEarlier(r)) continue;   // cut the whole subtree here
            early(r + 1);
        }
    }

    public static void main(String[] args) {
        System.out.println("n  solutions  calls(no pruning)  calls(pruning)");
        for (n = 4; n <= 7; n++) {
            colOf = new int[n];
            calls = solutions = 0;
            late(0);
            long a = calls, s = solutions;
            calls = solutions = 0;
            early(0);
            System.out.println(n + "  " + s + "  " + a + "  " + calls);
        }
    }
}

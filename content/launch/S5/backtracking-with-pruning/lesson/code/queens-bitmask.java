public class Main {
    static int n, full;
    static long solutions;

    // cols, left, right: bit c is 1 when column c is attacked in this row.
    static void place(int cols, int left, int right) {
        if (cols == full) {                    // every column has a queen
            solutions++;
            return;
        }
        int safe = full & ~(cols | left | right);   // safe columns, all at once: O(1)
        while (safe != 0) {
            int bit = safe & -safe;            // lowest safe column
            safe -= bit;
            place(cols | bit, ((left | bit) << 1) & full, (right | bit) >> 1);
        }
    }

    public static void main(String[] args) {
        for (n = 1; n <= 12; n++) {
            full = (1 << n) - 1;
            solutions = 0;
            place(0, 0, 0);
            System.out.println("n = " + n + ": " + solutions);
        }
        System.out.println("lowest bit of 12 is column " + Integer.numberOfTrailingZeros(12));
    }
}

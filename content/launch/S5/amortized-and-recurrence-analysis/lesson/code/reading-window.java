public class Main {
    // Longest run of days whose reading minutes add up to at most 60 (two pointers).
    // The left end only moves right, so it moves at most n times in the whole run.
    public static void main(String[] args) {
        int[] mins = {20, 15, 40, 10, 5, 25, 30, 5, 10, 50, 5, 5};
        int n = mins.length, limit = 60;
        int left = 0, best = 0, sum = 0;
        long rightMoves = 0, leftMoves = 0;
        for (int right = 0; right < n; right++) {
            sum += mins[right]; rightMoves++;
            while (sum > limit) { sum -= mins[left]; left++; leftMoves++; }
            best = Math.max(best, right - left + 1);
        }
        System.out.printf("best run = %d days%n", best);
        System.out.printf("right moves = %d, left moves = %d, total = %d (at most 2n = %d)%n",
                rightMoves, leftMoves, rightMoves + leftMoves, 2 * n);
    }
}

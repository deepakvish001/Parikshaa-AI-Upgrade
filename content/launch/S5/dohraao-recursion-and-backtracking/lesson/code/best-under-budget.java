import java.util.*;

public class Main {
    // Worked example 1: pick/skip + a bound. Choose some items so that the
    // total cost is as big as possible but not above the budget.
    static int[] cost;
    static int[] suffixSum;   // suffixSum[i] = cost[i] + ... + cost[n-1]
    static int budget, best;
    static long calls;

    static void search(int i, int sum, boolean useBound) {
        calls++;
        best = Math.max(best, sum);
        if (i == cost.length) return;
        // Bound: even taking every item left cannot beat best, so cut.
        if (useBound && sum + suffixSum[i] <= best) return;
        if (sum + cost[i] <= budget) search(i + 1, sum + cost[i], useBound); // pick
        search(i + 1, sum, useBound);                                        // skip
    }

    static int solve(int[] items, int b, boolean useBound) {
        int n = items.length;
        Integer[] boxed = new Integer[n];
        for (int i = 0; i < n; i++) boxed[i] = items[i];
        Arrays.sort(boxed, Collections.reverseOrder());   // big items first: best grows fast
        cost = new int[n];
        for (int i = 0; i < n; i++) cost[i] = boxed[i];
        suffixSum = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + cost[i];
        budget = b; best = 0; calls = 0;
        search(0, 0, useBound);
        return best;
    }

    public static void main(String[] args) {
        int[] small = {7, 3, 12, 5, 9};
        System.out.println("budget 20: best " + solve(small, 20, true));
        System.out.println("budget 6: best " + solve(small, 6, true));
        int[] big = new int[20];
        for (int i = 1; i <= 20; i++) big[i - 1] = i * 37 % 101 + 10;
        int a = solve(big, 500, false);
        long plain = calls;
        int b = solve(big, 500, true);
        System.out.println("20 items, budget 500: best " + a + " and " + b);
        System.out.println("calls without bound " + plain + ", with bound " + calls);
    }
}

import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Sum of min(subarray) over all subarrays, modulo MOD, in O(n).
    // leftEq:  true means the left walk also stops at an EQUAL value (prev <= a[i]).
    // rightEq: true means the right walk also stops at an EQUAL value (next <= a[i]).
    // The right rule is leftEq = false, rightEq = true: equal values are counted once.
    static long sumMins(long[] a, boolean leftEq, boolean rightEq) {
        int n = a.length;
        long[] left = new long[n], right = new long[n];
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && (leftEq ? a[st[top - 1]] > a[i] : a[st[top - 1]] >= a[i])) top--;
            left[i] = top == 0 ? i + 1 : i - st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && (rightEq ? a[st[top - 1]] > a[i] : a[st[top - 1]] >= a[i])) top--;
            right[i] = top == 0 ? n - i : st[top - 1] - i;
            st[top++] = i;
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            long ways = left[i] * right[i] % MOD;  // up to about 2.25 * 10^10: fits in long
            total = (total + a[i] % MOD * ways) % MOD;  // reduce before multiplying: 10^9 * 10^10 would overflow
        }
        return total;
    }

    static long slowSum(long[] a) {
        long total = 0;
        for (int l = 0; l < a.length; l++) {
            long low = Long.MAX_VALUE;
            for (int r = l; r < a.length; r++) { low = Math.min(low, a[r]); total = (total + low) % MOD; }
        }
        return total;
    }

    static long seed = 99;
    static int nextRand(int m) {
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        long[] a = {3, 1, 2, 4, 1};
        out.append("3 1 2 4 1 -> ").append(sumMins(a, false, true)).append("\n");

        long[] same = {2, 2, 2, 2};
        out.append("2 2 2 2, < left and <= right: ").append(sumMins(same, false, true)).append("\n");
        out.append("2 2 2 2, < on both sides:     ").append(sumMins(same, false, false)).append(" (counted twice)\n");
        out.append("2 2 2 2, <= on both sides:    ").append(sumMins(same, true, true)).append(" (some missed)\n");
        out.append("2 2 2 2, all 10 subarrays:    ").append(slowSum(same)).append("\n");

        int bad = 0;
        for (int t = 0; t < 300; t++) {
            long[] r = new long[1 + nextRand(50)];
            for (int i = 0; i < r.length; i++) r[i] = nextRand(5);  // values 0..4: many ties
            if (sumMins(r, false, true) != slowSum(r)) bad++;
        }
        out.append("300 random checks against O(n^2): mismatches = ").append(bad).append("\n");

        int n = 300000;
        long[] big = new long[n];
        for (int i = 0; i < n; i++) big[i] = 1 + nextRand(1000000000);
        out.append("n = ").append(n).append(", random values up to 10^9: ").append(sumMins(big, false, true)).append("\n");
        long[] flat = new long[n];
        Arrays.fill(flat, 1000000000L);
        out.append("n = ").append(n).append(", every value 10^9: ").append(sumMins(flat, false, true)).append("\n");
        System.out.print(out);
    }
}

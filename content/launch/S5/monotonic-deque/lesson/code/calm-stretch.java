import java.util.*;

public class Main {
    // Worked example 3. A watch records a heart rate every minute.
    // Find the longest stretch of minutes in which max - min <= d.
    // The window now grows and shrinks: right moves every step, left moves when the stretch breaks.
    // One deque gives the max, one gives the min, both hold indices.

    static int[] longestCalm(int[] a, int d) {  // {length, start}
        ArrayDeque<Integer> mx = new ArrayDeque<>(), mn = new ArrayDeque<>();
        int left = 0, bestLen = 0, bestStart = 0;
        for (int right = 0; right < a.length; right++) {
            while (!mx.isEmpty() && a[mx.peekLast()] <= a[right]) mx.pollLast();
            mx.offerLast(right);
            while (!mn.isEmpty() && a[mn.peekLast()] >= a[right]) mn.pollLast();
            mn.offerLast(right);
            while (a[mx.peekFirst()] - a[mn.peekFirst()] > d) {  // too wide: drop the oldest minute
                left++;
                if (mx.peekFirst() < left) mx.pollFirst();
                if (mn.peekFirst() < left) mn.pollFirst();
            }
            if (right - left + 1 > bestLen) {
                bestLen = right - left + 1;
                bestStart = left;
            }
        }
        return new int[] {bestLen, bestStart};
    }

    static int[] bruteCalm(int[] a, int d) {
        int bestLen = 0, bestStart = 0;
        for (int s = 0; s < a.length; s++) {
            int hi = a[s], lo = a[s];
            for (int e = s; e < a.length; e++) {
                hi = Math.max(hi, a[e]);
                lo = Math.min(lo, a[e]);
                if (hi - lo > d) break;
                if (e - s + 1 > bestLen) {
                    bestLen = e - s + 1;
                    bestStart = s;
                }
            }
        }
        return new int[] {bestLen, bestStart};
    }

    static long seed = 2026;
    static int nextRand(int m) {
        seed = (seed * 1103515245L + 12345) % 2147483648L;
        return (int) (seed % m);
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        int[] rate = {72, 75, 71, 80, 78, 77, 79, 76, 90, 88, 86};
        for (int d : new int[] {3, 4, 10}) {
            int[] r = longestCalm(rate, d);
            out.append("d = ").append(d).append(": longest calm stretch has ").append(r[0])
               .append(" minutes, from minute ").append(r[1]).append(" to ").append(r[1] + r[0] - 1).append("\n");
        }
        int same = 0;
        for (int t = 0; t < 500; t++) {
            int n = 1 + nextRand(30), d = nextRand(5);
            int[] b = new int[n];
            for (int i = 0; i < n; i++) b[i] = nextRand(8);
            if (Arrays.equals(longestCalm(b, d), bruteCalm(b, d))) same++;
        }
        out.append("500 random tests against the double loop: ").append(same).append(" match\n");
        System.out.print(out);
    }
}

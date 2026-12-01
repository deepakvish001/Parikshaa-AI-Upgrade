import java.util.*;

public class Main {
    // Largest rectangle in a histogram of bars with width 1.
    // When bar j is popped, it is the shortest bar of its best rectangle:
    //   the right edge is i (the first shorter bar on the right),
    //   the left edge is just after the new top (the first shorter bar on the left).
    // i == n acts as a bar of height 0, so every bar is popped at the end.
    static long largest(long[] h, boolean show, StringBuilder out) {
        int n = h.length;
        int[] st = new int[n + 1];  // indices; heights rise from bottom to top
        int top = 0;
        long best = 0;
        for (int i = 0; i <= n; i++) {
            long cur = (i == n) ? 0 : h[i];
            while (top > 0 && h[st[top - 1]] >= cur) {
                int j = st[--top];
                int left = top == 0 ? 0 : st[top - 1] + 1;
                long width = i - left;
                long area = h[j] * width;  // long: 10^9 * 10^5 does not fit in int
                if (show) out.append("  pop bar ").append(j).append(" (height ").append(h[j]).append("): bars ")
                             .append(left).append("..").append(i - 1).append(", width ").append(width)
                             .append(", area ").append(area).append("\n");
                best = Math.max(best, area);
            }
            st[top++] = i;
        }
        return best;
    }

    // O(n^2) check: fix the left edge, walk right, keep the lowest height so far.
    static long slowLargest(long[] h) {
        long best = 0;
        for (int l = 0; l < h.length; l++) {
            long low = Long.MAX_VALUE;
            for (int r = l; r < h.length; r++) {
                low = Math.min(low, h[r]);
                best = Math.max(best, low * (r - l + 1));
            }
        }
        return best;
    }

    static long seed = 77;
    static int nextRand(int m) {
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        long[] h = {2, 5, 4, 6, 3, 1, 4};
        out.append("bars: 2 5 4 6 3 1 4\n");
        long best = largest(h, true, out);
        out.append("largest = ").append(best).append("\n");

        int bad = 0;
        for (int t = 0; t < 300; t++) {
            long[] r = new long[1 + nextRand(60)];
            for (int i = 0; i < r.length; i++) r[i] = nextRand(8);  // small heights, so many ties
            if (largest(r, false, out) != slowLargest(r)) bad++;
        }
        out.append("300 random checks against O(n^2): mismatches = ").append(bad).append("\n");

        long[] tall = new long[100000];
        Arrays.fill(tall, 1000000000L);
        out.append("100000 bars of height 1000000000: largest = ").append(largest(tall, false, out)).append("\n");
        System.out.print(out);
    }
}

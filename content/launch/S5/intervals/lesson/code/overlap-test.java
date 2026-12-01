public class Main {
    // Two intervals overlap when the later start comes before the earlier end.
    // Closed [a, b] includes its end points, so a shared point counts: use <=.
    // Half-open [a, b) stops just before b, so a shared point does not count: use <.
    static boolean overlapClosed(int a, int b, int c, int d) { return Math.max(a, c) <= Math.min(b, d); }
    static boolean overlapHalfOpen(int a, int b, int c, int d) { return Math.max(a, c) < Math.min(b, d); }

    public static void main(String[] args) {
        int[][] pairs = {{2, 6, 5, 9}, {2, 6, 6, 8}, {2, 6, 7, 9}, {3, 10, 4, 5}, {9, 12, 2, 10}};
        StringBuilder out = new StringBuilder();
        for (int[] p : pairs) {
            int a = p[0], b = p[1], c = p[2], d = p[3];
            out.append("(").append(a).append(",").append(b).append(") and (").append(c).append(",").append(d)
               .append("): closed ").append(overlapClosed(a, b, c, d) ? "yes" : "no")
               .append(", half-open ").append(overlapHalfOpen(a, b, c, d) ? "yes" : "no");
            int lo = Math.max(a, c), hi = Math.min(b, d);  // the common part, if it has length
            if (lo < hi) out.append(", common part ").append(lo).append(" to ").append(hi);
            out.append("\n");
        }
        System.out.print(out);
    }
}

import java.util.*;

public class Main {
    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        // 1. Java has no pair: use int[] and compare field by field, like C++ pair.
        PriorityQueue<int[]> mx = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(b[1], a[1]));
        for (int[] p : new int[][]{{3, 1}, {5, 0}, {5, 2}, {1, 9}}) mx.offer(p);
        out.append("max-heap of pairs:");
        while (!mx.isEmpty()) { int[] p = mx.poll(); out.append(" (").append(p[0]).append(",").append(p[1]).append(")"); }
        out.append("\n");

        // 2. A min-heap of long[] when values pass 2^31 - 1; compare with Long.compare.
        PriorityQueue<long[]> ev = new PriorityQueue<>((a, b) ->
            a[0] != b[0] ? Long.compare(a[0], b[0])
          : a[1] != b[1] ? Long.compare(a[1], b[1])
          : Long.compare(a[2], b[2]));
        ev.offer(new long[]{4000000000L, 1, 7});
        ev.offer(new long[]{3000000000L, 0, 2});
        ev.offer(new long[]{4000000000L, 0, 5});
        ev.offer(new long[]{5, 2, 1});
        out.append("events by (time, type, id):");
        while (!ev.isEmpty()) {
            long[] e = ev.poll();
            out.append(" (").append(e[0]).append(",").append(e[1]).append(",").append(e[2]).append(")");
        }
        out.append("\n");

        // 3. Why a comparator must not subtract: a[0] - b[0] wraps round.
        int a = 2000000000, b = -2000000000;
        int wrapped = a - b;                 // the bug in (x, y) -> x[0] - y[0]
        int safe = Integer.compare(a, b);
        out.append("a - b as int: ").append(wrapped).append(" (says a < b: wrong)\n");
        out.append("safe compare: ").append(safe).append(" (a > b: right)\n");
        System.out.print(out);
    }
}

import java.util.*;

// Keys in both languages: the (a - b) key, ratio keys, long sums, and which
// heap is the default.
public class Main {
    static String show(int[][] v) {
        StringBuilder s = new StringBuilder();
        for (int[] x : v) s.append(" (").append(x[0]).append(",").append(x[1]).append(")");
        return s.toString();
    }

    public static void main(String[] args) {
        // 1. Profit sums pass int quickly. Keep them in long.
        int[] fee = {1000000000, 1000000000, 999999999};
        long total = 0;
        for (int f : fee) total += f;
        System.out.println("total fee " + total + " > INT_MAX " + Integer.MAX_VALUE + ", so use a 64-bit type");

        // 2. The (a - b) key. With big values, a - b does not fit in 32 bits.
        int a = 2000000000, b = -2000000000;
        long wide = (long) a - b;
        int wrapped = a - b;  // int math wraps around
        System.out.println("a - b in 64 bits: " + wide + ", in 32 bits: " + wrapped);
        int[][] s = {{2000000000, -2000000000}, {5, 9}, {-2000000000, 2000000000}, {7, 7}};
        Arrays.sort(s, Comparator.comparingLong(x -> (long) x[0] - x[1]));  // the key in long
        System.out.println("sorted by a - b:" + show(s));

        // 3. A ratio key t / w: compare t1 * w2 with t2 * w1, in long.
        int[][] p = {{100000, 99999}, {99999, 99998}, {3, 3}};  // {t, w}
        Arrays.sort(p, (x, y) -> Long.compare((long) x[0] * y[1], (long) y[0] * x[1]));
        System.out.println("sorted by t / w:" + show(p));

        // 4. Default heaps: Java PriorityQueue is a min-heap, which is what regret needs.
        PriorityQueue<Integer> mx = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> mn = new PriorityQueue<>();
        for (int x : new int[]{6, 2, 9, 4}) { mx.add(x); mn.add(x); }
        System.out.println("max-heap top " + mx.peek() + ", min-heap top " + mn.peek());
    }
}

import java.util.*;

// Worked example 1: a tailor takes orders. Each order needs 1 day, has a last
// day (deadline) and a fee. She sews one order per day, from day 1.
// Sort by deadline, heap by fee: push every fee into a min-heap, and when the
// heap holds more orders than the deadline allows, drop the smallest fee.
public class Main {
    static long seed = 2026;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static void sortOrders(int[][] ord) {
        Arrays.sort(ord, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
    }

    static long greedyFee(int[][] ord) {  // {deadline, fee}
        sortOrders(ord);
        PriorityQueue<Integer> kept = new PriorityQueue<>();
        long total = 0;
        for (int[] o : ord) {
            kept.add(o[1]);
            total += o[1];
            if (kept.size() > o[0]) total -= kept.poll();
        }
        return total;
    }

    // Brute force: try every subset. A subset fits if, sorted by deadline,
    // its i-th order (from 1) has deadline >= i.
    static long bruteFee(int[][] ord) {
        sortOrders(ord);
        int n = ord.length;
        long best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            long sum = 0;
            int day = 0;
            boolean ok = true;
            for (int i = 0; i < n; i++)
                if ((mask >> i & 1) == 1) {
                    day++;
                    if (ord[i][0] < day) ok = false;
                    sum += ord[i][1];
                }
            if (ok) best = Math.max(best, sum);
        }
        return best;
    }

    static String show(PriorityQueue<Integer> h) {  // a copy, smallest first
        PriorityQueue<Integer> c = new PriorityQueue<>(h);
        StringBuilder s = new StringBuilder("{");
        while (!c.isEmpty()) { if (s.length() > 1) s.append(' '); s.append(c.poll()); }
        return s.append('}').toString();
    }

    public static void main(String[] args) {
        char[] name = {'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'};
        int[][] ord = {{2, 50}, {1, 35}, {2, 60}, {3, 20}, {3, 45}, {4, 30}, {4, 25}, {1, 70}};
        Integer[] idx = new Integer[ord.length];
        for (int i = 0; i < idx.length; i++) idx[i] = i;
        Arrays.sort(idx, (x, y) -> ord[x][0] != ord[y][0] ? Integer.compare(ord[x][0], ord[y][0]) : Integer.compare(ord[x][1], ord[y][1]));
        PriorityQueue<Integer> kept = new PriorityQueue<>();
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i : idx) {
            int d = ord[i][0], fee = ord[i][1];
            kept.add(fee);
            total += fee;
            out.append("order ").append(name[i]).append(" (by day ").append(d).append(", fee ").append(fee).append("): ");
            if (kept.size() > d) {
                out.append("too many for day ").append(d).append(", drop ").append(kept.peek()).append(" -> ");
                total -= kept.poll();
            } else {
                out.append("keep -> ");
            }
            out.append(show(kept)).append("\n");
        }
        out.append("best total fee: ").append(total).append("\n");

        int tests = 3000, same = 0;
        for (int t = 0; t < tests; t++) {
            int n = rnd(1, 10);
            int[][] r = new int[n][];
            for (int j = 0; j < n; j++) { int d = rnd(1, 5); r[j] = new int[]{d, rnd(1, 99)}; }
            if (greedyFee(r) == bruteFee(r)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}

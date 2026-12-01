import java.util.*;

public class Main {
    // Electric buses at a depot. Bus i charges from minute s up to minute e: half-open [s, e).
    // A bus that leaves at minute 20 frees its bay for a bus that arrives at minute 20.
    static StringBuilder out = new StringBuilder();

    // Way 1: a heap. Sort by arrival; a min-heap holds {leave time, bay} of the bays in use.
    static int baysHeap(int[][] given, boolean print) {
        int[][] v = given.clone();
        Arrays.sort(v, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        PriorityQueue<int[]> busy = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int bays = 0;
        for (int[] bus : v) {
            int s = bus[0], e = bus[1], bay;
            if (!busy.isEmpty() && busy.peek()[0] <= s) {  // the earliest leaver is gone: reuse its bay
                bay = busy.poll()[1];
            } else {
                bay = ++bays;  // every bay is busy: open a new one
            }
            busy.offer(new int[]{e, bay});
            if (print) out.append("bus [").append(s).append(",").append(e).append("): bay ").append(bay).append("\n");
        }
        return bays;
    }

    // Way 2: a sweep. +1 at each arrival, -1 at each leave; on a tie the leave (-1) comes first.
    static int baysSweep(int[][] v) {
        int[][] ev = new int[2 * v.length][];
        for (int i = 0; i < v.length; i++) {
            ev[2 * i] = new int[]{v[i][0], +1};
            ev[2 * i + 1] = new int[]{v[i][1], -1};
        }
        Arrays.sort(ev, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int cur = 0, best = 0;
        for (int[] x : ev) {
            cur += x[1];
            best = Math.max(best, cur);
        }
        return best;
    }

    static long seed = 7;
    static int nxt(int m) {  // a small random generator, the same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    public static void main(String[] args) {
        int[][] buses = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
        int a = baysHeap(buses, true);
        out.append("heap: ").append(a).append(" bays, sweep: ").append(baysSweep(buses)).append(" bays\n");

        int[][] big = new int[20000][];
        for (int i = 0; i < 20000; i++) {
            int s = nxt(1000000);
            big[i] = new int[]{s, s + 1 + nxt(3000)};
        }
        out.append("20000 random buses: heap ").append(baysHeap(big, false)).append(", sweep ").append(baysSweep(big)).append("\n");
        System.out.print(out);
    }
}

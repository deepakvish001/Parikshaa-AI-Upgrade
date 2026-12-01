import java.util.*;

public class Main {
    // Repair stretches on a highway: {l, r} blocks the road from km l to km r.
    // Sort by start. Then each stretch either joins the last block or starts a new one.
    // Touching stretches (one ends at km 16, the next starts at km 16) join: no open road is left between them.
    static List<int[]> mergeAll(int[][] given) {
        int[][] v = given.clone();
        Arrays.sort(v, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] s : v) {
            if (!res.isEmpty() && s[0] <= res.get(res.size() - 1)[1]) {
                int[] last = res.get(res.size() - 1);
                last[1] = Math.max(last[1], s[1]);  // max: the new stretch may sit inside
            } else {
                res.add(new int[]{s[0], s[1]});
            }
        }
        return res;
    }

    static String show(List<int[]> v) {
        StringBuilder s = new StringBuilder();
        for (int[] p : v) s.append(s.length() == 0 ? "" : " ").append("[").append(p[0]).append(",").append(p[1]).append("]");
        return s.toString();
    }

    static long total(List<int[]> v) {
        long t = 0;
        for (int[] p : v) t += p[1] - p[0];
        return t;
    }

    static long seed = 2026;
    static int nxt(int m) {  // a small random generator, the same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    public static void main(String[] args) {
        int[][] repairs = {{12, 15}, {3, 7}, {30, 34}, {5, 9}, {16, 18}, {14, 16}, {40, 41}, {8, 10}};
        int[][] sorted = repairs.clone();
        Arrays.sort(sorted, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        StringBuilder out = new StringBuilder();
        out.append("sorted: ").append(show(Arrays.asList(sorted))).append("\n");
        List<int[]> m = mergeAll(repairs);
        out.append("merged: ").append(show(m)).append("\n");
        out.append(m.size()).append(" blocks, ").append(total(m)).append(" km closed\n");

        // Check against a brute force: mark every 1 km piece [x, x + 1] that some stretch covers.
        int[][] v = new int[2000][];
        for (int i = 0; i < 2000; i++) {
            int l = nxt(5000), len = 1 + nxt(8);
            v[i] = new int[]{l, l + len};
        }
        boolean[] cov = new boolean[5100];
        for (int[] p : v)
            for (int x = p[0]; x < p[1]; x++) cov[x] = true;
        long pieces = 0, runs = 0;
        for (int x = 0; x < 5100; x++) {
            if (cov[x]) pieces++;
            if (cov[x] && (x == 0 || !cov[x - 1])) runs++;
        }
        List<int[]> mv = mergeAll(v);
        out.append("random check: 2000 stretches, ").append(mv.size()).append(" blocks, ").append(total(mv))
           .append(" km; brute force: ").append(runs).append(" blocks, ").append(pieces).append(" km\n");
        System.out.print(out);
    }
}

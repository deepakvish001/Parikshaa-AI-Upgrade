import java.util.*;

// One oven bakes 1 tray per slot. Trays of the same kind need at least k other
// slots between them. Find the fewest slots, and so the idle slots.
// Heap way: each slot, bake the ready kind with the most trays left.
// Count way: f = the largest count, m = kinds with count f;
// slots = max(total, (f - 1) * (k + 1) + m).
public class Main {
    static long seed = 9;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static String simulate(String trays, int k) {
        int[] cnt = new int[26];
        for (char c : trays.toCharArray()) cnt[c - 'A']++;
        // {trays left, kind}: most left first, then the smaller letter
        PriorityQueue<int[]> ready = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(y[0], x[0]) : Integer.compare(x[1], y[1]));
        for (int c = 0; c < 26; c++) if (cnt[c] > 0) ready.add(new int[]{cnt[c], c});
        ArrayDeque<int[]> cooling = new ArrayDeque<>();  // {ready at slot, trays left, kind}
        StringBuilder plan = new StringBuilder();
        for (int slot = 0; !ready.isEmpty() || !cooling.isEmpty(); slot++) {
            while (!cooling.isEmpty() && cooling.peekFirst()[0] <= slot) {
                int[] c = cooling.pollFirst();
                ready.add(new int[]{c[1], c[2]});
            }
            if (ready.isEmpty()) { plan.append('_'); continue; }  // nothing may bake: idle
            int[] top = ready.poll();
            plan.append((char) ('A' + top[1]));
            if (top[0] > 1) cooling.addLast(new int[]{slot + k + 1, top[0] - 1, top[1]});
        }
        return plan.toString();
    }

    static long byCount(String trays, int k) {
        int[] cnt = new int[26];
        for (char c : trays.toCharArray()) cnt[c - 'A']++;
        int f = 0, m = 0;
        for (int x : cnt) f = Math.max(f, x);
        for (int x : cnt) if (x == f) m++;
        return Math.max((long) trays.length(), (long) (f - 1) * (k + 1) + m);
    }

    public static void main(String[] args) {
        String[] trays = {"AAAAABBBCC", "AAAABBBBCCDE", "AAAABBBB"};
        int[] ks = {2, 2, 3};
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < trays.length; i++) {
            String plan = simulate(trays[i], ks[i]);
            out.append(trays[i]).append(" k=").append(ks[i]).append(": ").append(plan).append("  slots ").append(plan.length())
               .append(", idle ").append(plan.length() - trays[i].length()).append(", by count ").append(byCount(trays[i], ks[i])).append("\n");
        }
        int tests = 3000, same = 0;
        for (int t = 0; t < tests; t++) {
            int n = rnd(1, 30), kinds = rnd(1, 5), k = rnd(0, 4);
            StringBuilder s = new StringBuilder();
            for (int i = 0; i < n; i++) s.append((char) ('A' + rnd(0, kinds - 1)));
            if (simulate(s.toString(), k).length() == byCount(s.toString(), k)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" heap = count\n");
        System.out.print(out);
    }
}

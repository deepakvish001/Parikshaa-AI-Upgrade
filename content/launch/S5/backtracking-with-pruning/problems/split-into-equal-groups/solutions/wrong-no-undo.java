import java.io.*;
import java.util.*;

public class Main {
    // Puts the boxes order[p..] into the k groups; true when every box has a group.
    static boolean place(int p, Integer[] order, int[] w, int k, int target, int[] sums, int[] group) {
        // Base case: every box has a group, and no group passed the target, so every group is exactly the target.
        if (p == order.length) return true;
        int box = order[p];
        int x = w[box];
        boolean emptyTried = false;
        for (int j = 0; j < k; j++) {
            // Rule check before we choose: the group must have room for this box.
            if (sums[j] + x > target) continue;
            // Symmetry: all empty groups look the same, so we try only the first empty one.
            if (sums[j] == 0) {
                if (emptyTried) continue;
                emptyTried = true;
            }
            sums[j] += x;  // choose
            group[box] = j + 1;
            if (place(p + 1, order, w, k, target, sums, group)) return true;  // explore
            // BUG: no undo here, so the group keeps the weight of a box that left it.
        }
        return false;
    }

    // Returns the group of every box (1..k), or null when no split exists.
    static int[] splitGroups(int[] w, int k) {
        int n = w.length;
        int total = 0, heaviest = 0;
        for (int x : w) {
            total += x;
            heaviest = Math.max(heaviest, x);
        }
        // Prune 1: k equal groups need a total that k divides.
        if (total % k != 0) return null;
        int target = total / k;
        // Prune 2: a box heavier than one group can never fit.
        if (heaviest > target) return null;
        // Heaviest first (equal weights keep their input order): big boxes fail early.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> w[b] - w[a]);  // stable for objects
        int[] sums = new int[k];
        int[] group = new int[n];
        if (place(0, order, w, k, target, sums, group)) return group;
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[] group = splitGroups(w, k);
        StringBuilder out = new StringBuilder();
        if (group == null) {
            out.append("NO\n");
        } else {
            out.append("YES\n");
            for (int i = 0; i < n; i++) out.append(group[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

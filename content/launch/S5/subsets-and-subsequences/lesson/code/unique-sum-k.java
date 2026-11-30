import java.util.*;

public class Main {
    static int[] a = {3, 1, 4, 1, 2, 3};
    static int k = 6;
    static ArrayList<Integer> cur = new ArrayList<>();
    static int nodes = 0;

    // Pick the next item from start onwards; left is how much sum we still need.
    static void solve(int start, int left) {
        nodes++;
        if (left == 0) { System.out.println(cur); return; }
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;   // duplicate at this level
            if (a[i] > left) break;                        // sorted: all later items are bigger
            cur.add(a[i]);
            solve(i + 1, left - a[i]);
            cur.remove(cur.size() - 1);
        }
    }

    // Count index-sets with sum k, to see how many repeats we avoided.
    static int countAll(int i, int sum) {
        if (i == a.length) return sum == k ? 1 : 0;
        return countAll(i + 1, sum + a[i]) + countAll(i + 1, sum);
    }

    public static void main(String[] args) {
        Arrays.sort(a);                                    // 1 1 2 3 3 4
        System.out.println("index sets with sum " + k + ": " + countAll(0, 0));
        System.out.println("unique:");
        solve(0, k);
        System.out.println("nodes visited = " + nodes);
    }
}

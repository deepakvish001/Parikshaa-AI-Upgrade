import java.util.*;

public class Main {
    static ArrayList<Integer> cur = new ArrayList<>();

    // Items may be reused: after taking a[i], the next call starts at i again.
    static void reuse(int[] a, int start, int left) {
        if (left == 0) { System.out.println(cur); return; }
        for (int i = start; i < a.length; i++) {
            if (a[i] > left) break;            // sorted and positive: the rest are bigger too
            cur.add(a[i]);
            reuse(a, i, left - a[i]);          // i, not i + 1
            cur.remove(cur.size() - 1);
        }
    }

    // Each position used at most once, and no group printed twice.
    static void once(int[] a, int start, int left) {
        if (left == 0) { System.out.println(cur); return; }
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;   // same value at this level: skip
            if (a[i] > left) break;
            cur.add(a[i]);
            once(a, i + 1, left - a[i]);       // i + 1: this position is spent
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) {
        int[] coins = {5, 2, 3};
        Arrays.sort(coins);
        System.out.println("reuse, target 8:");
        reuse(coins, 0, 8);
        int[] cards = {2, 5, 2, 1, 2};
        Arrays.sort(cards);                    // {1, 2, 2, 2, 5}
        System.out.println("once, target 5:");
        once(cards, 0, 5);
    }
}

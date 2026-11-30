import java.util.*;

public class Main {
    static int[] a = {2, 1, 2, 1};
    static boolean[] used;
    static ArrayList<Integer> cur = new ArrayList<>();
    static int leaves = 0;

    static void permute(boolean skip) {
        if (cur.size() == a.length) {
            if (skip) System.out.println(cur);
            leaves++;
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            // Equal copies go in left to right: a[i] may be used only after a[i - 1] is.
            if (skip && i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            cur.add(a[i]);
            permute(skip);
            cur.remove(cur.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        Arrays.sort(a);                  // {1, 1, 2, 2}: equal values side by side
        used = new boolean[a.length];
        permute(false);
        System.out.println("without the rule: " + leaves + " leaves");
        leaves = 0;
        permute(true);
        System.out.println("with the rule: " + leaves + " leaves");
    }
}

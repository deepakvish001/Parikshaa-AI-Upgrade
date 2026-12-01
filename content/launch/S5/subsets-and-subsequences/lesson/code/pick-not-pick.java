import java.util.*;

public class Main {
    static int leaves = 0;

    // Decide item i: pick it or leave it. All frames share the one list cur.
    static void subsets(int[] a, int i, ArrayList<Integer> cur, List<List<Integer>> all) {
        if (i == a.length) {               // every item is decided: cur is one subset
            all.add(new ArrayList<>(cur)); // store a copy, not cur itself
            leaves++;
            return;
        }
        cur.add(a[i]);                     // pick a[i]
        subsets(a, i + 1, cur, all);
        cur.remove(cur.size() - 1);        // undo the pick (backtrack)
        subsets(a, i + 1, cur, all);       // not pick a[i]
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        List<List<Integer>> all = new ArrayList<>();
        subsets(a, 0, new ArrayList<>(), all);
        for (List<Integer> s : all) System.out.println(s);
        System.out.println("leaves = " + leaves);
    }
}

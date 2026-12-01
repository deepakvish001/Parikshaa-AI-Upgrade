import java.util.*;

public class Main {
    // Dry run: pick/skip + pruning. Find every group of the sorted values
    // that adds up to exactly T. Print a line at each prune and each find.
    static int[] a = {2, 3, 4, 6};
    static int T = 6;
    static ArrayList<Integer> chosen = new ArrayList<>();
    static int answers = 0, calls = 0;

    static String show(List<Integer> v) {
        StringBuilder s = new StringBuilder("[");
        for (int k = 0; k < v.size(); k++) s.append(k > 0 ? " " : "").append(v.get(k));
        return s.append("]").toString();
    }

    static void go(int i, int sum) {
        calls++;
        if (sum == T) { answers++; System.out.println("found " + show(chosen)); return; }
        if (i == a.length) return;
        if (sum + a[i] > T) {               // sorted: every later value is bigger too
            System.out.println("prune at " + a[i] + ", chosen " + show(chosen));
            return;
        }
        chosen.add(a[i]);                   // pick
        go(i + 1, sum + a[i]);
        chosen.remove(chosen.size() - 1);   // undo the pick
        go(i + 1, sum);                     // skip
    }

    public static void main(String[] args) {
        go(0, 0);
        System.out.println("answers " + answers + ", calls " + calls);
    }
}

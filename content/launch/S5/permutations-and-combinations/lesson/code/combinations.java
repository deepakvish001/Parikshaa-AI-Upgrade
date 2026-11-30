import java.util.*;

public class Main {
    static int n = 4, k = 2;
    static ArrayList<Integer> cur = new ArrayList<>();
    static int found = 0;

    // Choose the rest of cur from start..n. Items only grow, so each group appears once.
    static void choose(int start) {
        if (cur.size() == k) {
            System.out.println(cur);
            found++;
            return;
        }
        for (int x = start; x <= n; x++) {
            cur.add(x);
            choose(x + 1);       // the next item must be bigger than x
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) {
        choose(1);
        System.out.println("C(" + n + ", " + k + ") = " + found);
    }
}

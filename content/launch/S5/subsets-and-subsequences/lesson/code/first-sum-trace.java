import java.util.*;

public class Main {
    static int[] a = {1, 2, 1};
    static int k = 2;
    static ArrayList<Integer> cur = new ArrayList<>();

    // Find one subsequence with sum k, printing every add, remove and leaf.
    static boolean findFirst(int i, int sum) {
        if (i == a.length) {
            System.out.println("leaf " + cur + " sum " + sum + ": " + (sum == k ? "yes" : "no"));
            return sum == k;
        }
        cur.add(a[i]);
        System.out.println("pick " + a[i] + " -> " + cur);
        if (findFirst(i + 1, sum + a[i])) return true;   // found: stop at once
        cur.remove(cur.size() - 1);
        System.out.println("pop -> " + cur);
        return findFirst(i + 1, sum);                     // not pick a[i]
    }

    public static void main(String[] args) {
        if (findFirst(0, 0)) System.out.println("found " + cur);
    }
}

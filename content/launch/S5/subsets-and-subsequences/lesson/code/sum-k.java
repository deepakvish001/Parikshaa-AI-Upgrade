import java.util.*;

public class Main {
    static int[] a = {4, 1, 3, 2, 5};
    static int n = 5, k = 5;
    static ArrayList<Integer> cur = new ArrayList<>();
    static long calls = 0;

    // Version 1: print every subsequence with sum k.
    static void printAll(int i, int sum) {
        calls++;
        if (i == n) {
            if (sum == k) System.out.println(cur);
            return;
        }
        cur.add(a[i]);
        printAll(i + 1, sum + a[i]);   // pick a[i]
        cur.remove(cur.size() - 1);
        printAll(i + 1, sum);          // not pick a[i]
    }

    // Version 2: count them. No list needed; return the count and add.
    static int countWays(int i, int sum) {
        if (i == n) return sum == k ? 1 : 0;
        return countWays(i + 1, sum + a[i]) + countWays(i + 1, sum);
    }

    // Version 3: find one and stop. true means "found, stop everything".
    static boolean findFirst(int i, int sum) {
        calls++;
        if (i == n) return sum == k;
        cur.add(a[i]);
        if (findFirst(i + 1, sum + a[i])) return true;  // found: keep cur as it is
        cur.remove(cur.size() - 1);
        return findFirst(i + 1, sum);
    }

    public static void main(String[] args) {
        System.out.println("all with sum " + k + ":");
        printAll(0, 0);
        long allCalls = calls;
        System.out.println("count = " + countWays(0, 0));
        calls = 0;
        cur.clear();
        if (findFirst(0, 0)) System.out.println("first = " + cur);
        System.out.println("calls: all = " + allCalls + ", first = " + calls);
    }
}

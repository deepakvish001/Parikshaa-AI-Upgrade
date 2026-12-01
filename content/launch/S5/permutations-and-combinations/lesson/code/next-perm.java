import java.util.*;

public class Main {
    static void swap(int[] a, int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }

    static void reverse(int[] a, int from, int to) {   // reverse a[from..to]
        while (from < to) swap(a, from++, to--);
    }

    // Java has no next_permutation, so we write it: the next arrangement in dictionary order.
    static boolean nextPermutation(int[] a, boolean talk) {
        int n = a.length;
        int p = n - 2;
        while (p >= 0 && a[p] >= a[p + 1]) p--;      // 1. pivot: first drop, from the right
        if (p < 0) {                                  // the whole array falls: last arrangement
            reverse(a, 0, n - 1);                     // wrap round to the first one
            return false;
        }
        int q = n - 1;
        while (a[q] <= a[p]) q--;                     // 2. from the right, first item bigger than the pivot
        if (talk) System.out.println("pivot a[" + p + "] = " + a[p] + ", swap with a[" + q + "] = " + a[q]);
        swap(a, p, q);
        if (talk) System.out.println("after swap: " + Arrays.toString(a));
        reverse(a, p + 1, n - 1);                     // 3. the tail was falling: make it rise
        if (talk) System.out.println("after reverse: " + Arrays.toString(a));
        return true;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 4, 2};
        nextPermutation(a, true);

        int[] b = {3, 2, 1};
        boolean ok = nextPermutation(b, false);
        System.out.println("[3, 2, 1] has a next: " + (ok ? "yes" : "no") + ", array is now " + Arrays.toString(b));

        int[] c = {2, 1, 2};
        Arrays.sort(c);                               // start from the smallest arrangement
        int count = 0;
        do {
            System.out.println(Arrays.toString(c));
            count++;
        } while (nextPermutation(c, false));
        System.out.println("arrangements of {2, 1, 2}: " + count);
    }
}

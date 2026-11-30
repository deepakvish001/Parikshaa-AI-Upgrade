import java.util.*;

public class Main {
    static void swap(int[] a, int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }

    // Turn a into the next arrangement in dictionary order and return true.
    // If a is already the last one, return false.
    static boolean nextPermutation(int[] a) {
        int n = a.length;
        int p = n - 2;
        while (p >= 0 && a[p] >= a[p + 1]) p--;   // pivot: first drop from the right
        if (p < 0) return false;
        int q = n - 1;
        while (a[q] <= a[p]) q--;                  // first item bigger than the pivot, from the right
        swap(a, p, q);
        for (int i = p + 1, j = n - 1; i < j; i++, j--) swap(a, i, j);   // reverse the tail
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        if (!nextPermutation(a)) {
            System.out.println("last");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }
}

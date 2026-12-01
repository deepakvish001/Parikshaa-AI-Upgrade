import java.util.Arrays;
import java.util.concurrent.ThreadLocalRandom;

public class Main {
    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    // Java has no nth_element: write quickselect with a random pivot.
    static int kthSmallest(int[] a, int k) {
        ThreadLocalRandom rng = ThreadLocalRandom.current();
        int lo = 0, hi = a.length - 1;
        while (lo < hi) {
            swap(a, rng.nextInt(lo, hi + 1), hi);         // random pivot in lo..hi
            int pivot = a[hi], i = lo;
            for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);
            swap(a, i, hi);
            if (i == k) return a[i];
            if (k < i) hi = i - 1; else lo = i + 1;
        }
        return a[k];
    }

    // Shuffle first, so no fixed input can be the slow case of Arrays.sort(int[]).
    static void shuffle(int[] a) {
        ThreadLocalRandom rng = ThreadLocalRandom.current();
        for (int i = a.length - 1; i > 0; i--) swap(a, i, rng.nextInt(i + 1));
    }

    public static void main(String[] args) {
        int[] a = {41, 7, 93, 18, 66, 25, 7, 80, 52, 34, 12};
        int n = a.length;

        int[] b = a.clone();
        System.out.println("median (6th smallest) = " + kthSmallest(b, n / 2));

        int[] c = a.clone();
        kthSmallest(c, 2);                                // the 3 smallest move to the front
        Arrays.sort(c, 0, 3);                             // sort only those 3
        System.out.println("3 smallest: " + c[0] + " " + c[1] + " " + c[2]);

        int[] d = a.clone();
        shuffle(d);                                       // then the dual-pivot sort is safe
        Arrays.sort(d);
        StringBuilder sb = new StringBuilder("sorted:");
        for (int x : d) sb.append(" ").append(x);
        System.out.println(sb);
    }
}

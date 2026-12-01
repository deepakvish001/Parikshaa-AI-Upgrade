import java.util.Arrays;

public class Main {
    static long comparisons = 0;
    static boolean trace = false;

    static long seed = 4;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    static int partitionRandom(int[] a, int lo, int hi) {
        swap(a, lo + rnd(hi - lo + 1), hi);           // random pivot, moved to the end
        int pivot = a[hi];
        int i = lo;
        for (int j = lo; j < hi; j++) {
            comparisons++;
            if (a[j] < pivot) { swap(a, i, j); i++; }
        }
        swap(a, i, hi);
        return i;
    }

    // The value that would sit at index k (0-based) if a were sorted. a is reordered.
    static int quickSelect(int[] a, int k) {
        int lo = 0, hi = a.length - 1;
        while (lo < hi) {
            int p = partitionRandom(a, lo, hi);
            if (trace) {
                String where = p == k ? ", found" : (k < p ? ", go left" : ", go right");
                System.out.println("range " + lo + ".." + hi + ": pivot " + a[p] + " lands at " + p + where);
            }
            if (p == k) return a[p];
            if (k < p) hi = p - 1;                    // only one side is kept
            else lo = p + 1;
        }
        if (trace) System.out.println("range " + lo + ".." + hi + ": one item left");
        return a[k];
    }

    public static void main(String[] args) {
        int[] a = {9, 4, 7, 1, 8, 2, 6, 3, 5};
        trace = true;
        int fourth = quickSelect(a, 3);
        System.out.println("4th smallest = " + fourth);
        trace = false;

        int n = 100000;
        int[] big = new int[n];
        for (int i = 0; i < n; i++) big[i] = rnd(1000000000);
        int[] sortedBig = big.clone();
        Arrays.sort(sortedBig);
        for (int k : new int[] {1, 50000, 100000}) {
            int[] b = big.clone();
            comparisons = 0;
            int v = quickSelect(b, k - 1);
            System.out.println("k = " + k + ": " + v + (v == sortedBig[k - 1] ? " (sort agrees)" : " (WRONG)")
                + ", comparisons = " + comparisons);
        }
    }
}

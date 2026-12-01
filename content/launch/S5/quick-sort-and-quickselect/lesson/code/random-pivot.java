public class Main {
    static long comparisons = 0;
    static boolean useRandom = false;

    static long seed = 99;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    static int partitionAt(int[] a, int lo, int hi) {
        if (useRandom) swap(a, lo + rnd(hi - lo + 1), hi);    // random item becomes the pivot
        int pivot = a[hi];
        int i = lo;
        for (int j = lo; j < hi; j++) {
            comparisons++;
            if (a[j] < pivot) { swap(a, i, j); i++; }
        }
        swap(a, i, hi);
        return i;
    }

    static void quickSort(int[] a, int lo, int hi) {  // smaller part by recursion, bigger by loop
        while (lo < hi) {
            int p = partitionAt(a, lo, hi);
            if (p - lo < hi - p) { quickSort(a, lo, p - 1); lo = p + 1; }
            else { quickSort(a, p + 1, hi); hi = p - 1; }
        }
    }

    static long count(int[] a, boolean randomPivot) {
        a = a.clone();
        comparisons = 0; useRandom = randomPivot;
        quickSort(a, 0, a.length - 1);
        return comparisons;
    }

    public static void main(String[] args) {
        int n = 1000;
        int[] rndIn = new int[n], sortedIn = new int[n], equalIn = new int[n];
        for (int k = 0; k < n; k++) { rndIn[k] = rnd(1000000); sortedIn[k] = k; equalIn[k] = 7; }
        System.out.println("n = 1000         fixed pivot   random pivot");
        System.out.println("random input:    " + String.format("%11d%15d", count(rndIn, false), count(rndIn, true)));
        System.out.println("sorted input:    " + String.format("%11d%15d", count(sortedIn, false), count(sortedIn, true)));
        System.out.println("all items equal: " + String.format("%11d%15d", count(equalIn, false), count(equalIn, true)));
        System.out.println("n log2 n is about 9966, n(n-1)/2 = 499500");
    }
}

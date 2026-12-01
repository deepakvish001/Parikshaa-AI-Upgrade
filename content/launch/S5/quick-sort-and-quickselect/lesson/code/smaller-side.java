public class Main {
    static long comparisons = 0;
    static int maxDepth = 0;

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    static int lomuto(int[] a, int lo, int hi) {
        int pivot = a[hi];                            // still the fixed last-item pivot
        int i = lo;
        for (int j = lo; j < hi; j++) {
            comparisons++;
            if (a[j] < pivot) { swap(a, i, j); i++; }
        }
        swap(a, i, hi);
        return i;
    }

    // Recurse only into the smaller part; the loop handles the bigger part.
    // Each call gets at most half of its range, so the depth is at most about log2 n.
    static void quickSortLoop(int[] a, int lo, int hi, int depth) {
        if (lo >= hi) return;
        maxDepth = Math.max(maxDepth, depth);
        while (lo < hi) {
            int p = lomuto(a, lo, hi);
            if (p - lo < hi - p) {
                quickSortLoop(a, lo, p - 1, depth + 1);   // smaller part: recurse
                lo = p + 1;                               // bigger part: loop again
            } else {
                quickSortLoop(a, p + 1, hi, depth + 1);
                hi = p - 1;
            }
        }
    }

    static long seed = 7;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static boolean isSorted(int[] a) {
        for (int k = 1; k < a.length; k++) if (a[k - 1] > a[k]) return false;
        return true;
    }

    static void run(String name, int[] a) {
        comparisons = 0; maxDepth = 0;
        quickSortLoop(a, 0, a.length - 1, 1);
        System.out.println(name + ": comparisons = " + comparisons + ", max depth = " + maxDepth
            + ", sorted = " + (isSorted(a) ? "yes" : "no"));
    }

    public static void main(String[] args) {
        int n = 10000;
        int[] r = new int[n], s = new int[n];
        for (int k = 0; k < n; k++) { r[k] = rnd(1000000); s[k] = k; }
        run("n = 10000 random", r);
        run("n = 10000 sorted", s);
    }
}

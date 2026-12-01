public class Main {
    static long comparisons = 0;
    static int maxDepth = 0;
    static boolean trace = false;

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    static int lomuto(int[] a, int lo, int hi) {
        int pivot = a[hi];                            // fixed pivot: the last item
        int i = lo;
        for (int j = lo; j < hi; j++) {
            comparisons++;
            if (a[j] < pivot) { swap(a, i, j); i++; }
        }
        swap(a, i, hi);
        return i;
    }

    static void quickSort(int[] a, int lo, int hi, int depth) {
        if (lo >= hi) return;                         // 0 or 1 item: sorted
        maxDepth = Math.max(maxDepth, depth);
        int p = lomuto(a, lo, hi);                    // a[p] is now in its final place
        if (trace) {
            System.out.println("  ".repeat(depth - 1) + "sort " + lo + ".." + hi
                + ": pivot " + a[p] + " lands at " + p);
        }
        quickSort(a, lo, p - 1, depth + 1);           // trust: left part sorted
        quickSort(a, p + 1, hi, depth + 1);           // trust: right part sorted
    }

    static long seed = 2024;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static boolean isSorted(int[] a) {
        for (int k = 1; k < a.length; k++) if (a[k - 1] > a[k]) return false;
        return true;
    }

    static void stats(String name, int[] a) {
        comparisons = 0; maxDepth = 0;
        quickSort(a, 0, a.length - 1, 1);
        System.out.println(name + ": comparisons = " + comparisons + ", max depth = " + maxDepth
            + ", sorted = " + (isSorted(a) ? "yes" : "no"));
    }

    public static void main(String[] args) {
        int[] a = {5, 1, 8, 3, 9, 2, 7, 4};
        trace = true;
        quickSort(a, 0, a.length - 1, 1);
        StringBuilder sb = new StringBuilder("result:");
        for (int v : a) sb.append(" ").append(v);
        System.out.println(sb);
        trace = false;

        int n = 1000;
        int[] r = new int[n], s = new int[n];
        for (int k = 0; k < n; k++) { r[k] = rnd(1000000); s[k] = k; }
        stats("n = 1000 random", r);
        stats("n = 1000 sorted", s);
    }
}

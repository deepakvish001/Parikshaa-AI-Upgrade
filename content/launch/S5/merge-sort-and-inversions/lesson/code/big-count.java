public class Main {
    static int[] tmp;           // made once, reused by every merge
    static long merges = 0;

    static long sortCount(int[] a, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
        merges++;
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else { inv += mid - i + 1; tmp[k++] = a[j++]; }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
        return inv;
    }

    public static void main(String[] args) {
        int n = 100000;
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = n - k;  // n, n-1, ..., 1: every pair is inverted
        tmp = new int[n];                          // the only allocation for the sort
        long inv = sortCount(a, 0, n - 1);
        System.out.println("inversions = " + inv);
        System.out.println("n(n-1)/2   = " + (long) n * (n - 1) / 2);
        System.out.println("as a 32-bit int it would read " + (int) inv);
        System.out.println("merges = " + merges + ", buffers made = 1");
    }
}

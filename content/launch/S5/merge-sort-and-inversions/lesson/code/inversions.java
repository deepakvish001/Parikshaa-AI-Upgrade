public class Main {
    static int[] tmp;

    // Sort a[lo..hi] and return the number of pairs i < j with a[i] > a[j] in it.
    static long sortCount(int[] a, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else {
                inv += mid - i + 1;               // a[i..mid] are all bigger than a[j]
                tmp[k++] = a[j++];
            }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
        return inv;
    }

    static long countInversions(int[] orig) {    // works on a copy: the caller's array stays as it is
        int[] a = orig.clone();
        tmp = new int[a.length];
        return sortCount(a, 0, a.length - 1);
    }

    static long brute(int[] a) {
        long c = 0;
        for (int i = 0; i < a.length; i++)
            for (int j = i + 1; j < a.length; j++)
                if (a[i] > a[j]) c++;
        return c;
    }

    public static void main(String[] args) {
        int[][] tests = {{5, 3, 8, 1, 6, 2}, {1, 2, 3, 4}, {4, 3, 2, 1}, {2, 2, 1, 2}};
        for (int[] t : tests) System.out.println("merge = " + countInversions(t) + ", brute = " + brute(t));
        int[] big = new int[2000];
        long x = 7;
        for (int k = 0; k < big.length; k++) { x = (x * 1103515245L + 12345) % 2147483648L; big[k] = (int) (x % 1000); }
        System.out.println("n = 2000: merge = " + countInversions(big) + ", brute = " + brute(big));
    }
}

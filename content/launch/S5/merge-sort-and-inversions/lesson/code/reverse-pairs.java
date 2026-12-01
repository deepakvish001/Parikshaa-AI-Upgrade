public class Main {
    static long[] tmp;

    // Count pairs i < j with a[i] > 2 * a[j], sorting a[lo..hi] on the way.
    static long sortCount(long[] a, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long cnt = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
        // Pass 1: count. Both halves are sorted, so j only moves forward.
        int j = mid + 1;
        for (int i = lo; i <= mid; i++) {
            while (j <= hi && a[i] > 2 * a[j]) j++;
            cnt += j - (mid + 1);
        }
        // Pass 2: the usual merge.
        int i = lo, k = lo;
        j = mid + 1;
        while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
        return cnt;
    }

    static long brute(long[] a) {
        long c = 0;
        for (int i = 0; i < a.length; i++)
            for (int j = i + 1; j < a.length; j++)
                if (a[i] > 2 * a[j]) c++;
        return c;
    }

    public static void main(String[] args) {
        long[][] tests = {{7, 2, 9, 3, 1, 5}, {-5, 1000000000, -3, 1200000000}, {4, 2, 1}};
        for (long[] t : tests) {
            long b = brute(t);
            tmp = new long[t.length];
            System.out.println("merge = " + sortCount(t, 0, t.length - 1) + ", brute = " + b);
        }
    }
}

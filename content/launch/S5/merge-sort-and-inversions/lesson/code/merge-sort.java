public class Main {
    static int[] tmp;   // one buffer for the whole sort, made once in main

    static String show(int[] a, int lo, int hi) {
        StringBuilder s = new StringBuilder("[");
        for (int i = lo; i <= hi; i++) s.append(i > lo ? " " : "").append(a[i]);
        return s.append("]").toString();
    }

    // Merge the sorted runs a[lo..mid] and a[mid+1..hi] through tmp.
    static void mergeRuns(int[] a, int lo, int mid, int hi) {
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
    }

    static void mergeSort(int[] a, int lo, int hi) {
        if (lo >= hi) return;                     // 0 or 1 item: already sorted
        int mid = lo + (hi - lo) / 2;
        mergeSort(a, lo, mid);                    // trust: left half sorted
        mergeSort(a, mid + 1, hi);                // trust: right half sorted
        mergeRuns(a, lo, mid, hi);                // combine
        System.out.println("merge " + lo + ".." + hi + ": " + show(a, lo, hi));
    }

    public static void main(String[] args) {
        int[] a = {52, 17, 8, 33, 17, 90, 4, 61};
        tmp = new int[a.length];
        mergeSort(a, 0, a.length - 1);
        System.out.println("sorted: " + show(a, 0, a.length - 1));
    }
}

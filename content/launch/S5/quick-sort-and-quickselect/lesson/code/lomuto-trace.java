public class Main {
    static String show(int[] a) {
        StringBuilder s = new StringBuilder();
        for (int k = 0; k < a.length; k++) s.append(k > 0 ? " " : "").append(a[k]);
        return s.toString();
    }

    public static void main(String[] args) {
        int[] a = {7, 2, 9, 4, 3, 8, 5};
        int lo = 0, hi = a.length - 1;
        int pivot = a[hi];
        int i = lo;                                   // a[lo..i-1] < pivot, a[i..j-1] >= pivot
        System.out.println("pivot = " + pivot + ", i = " + i);
        for (int j = lo; j < hi; j++) {
            if (a[j] < pivot) {
                int t = a[i]; a[i] = a[j]; a[j] = t;
                System.out.println("j = " + j + ": " + a[i] + " < " + pivot + ", swap a[" + i + "] and a[" + j
                    + "] -> " + show(a) + ", i = " + (i + 1));
                i++;
            } else {
                System.out.println("j = " + j + ": " + a[j] + " >= " + pivot + ", skip");
            }
        }
        int t = a[i]; a[i] = a[hi]; a[hi] = t;
        System.out.println("place pivot: swap a[" + i + "] and a[" + hi + "] -> " + show(a));
        System.out.println("pivot " + pivot + " is at index " + i);
    }
}

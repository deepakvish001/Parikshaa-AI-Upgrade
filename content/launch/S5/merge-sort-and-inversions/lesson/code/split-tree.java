public class Main {
    static int[] a = {6, 2, 9, 4, 1, 7};

    static String show(int lo, int hi) {
        StringBuilder s = new StringBuilder("[");
        for (int i = lo; i <= hi; i++) s.append(i > lo ? " " : "").append(a[i]);
        return s.append("]").toString();
    }

    // Divide only: print how merge sort would split a[lo..hi].
    static void split(int lo, int hi, int depth) {
        System.out.println(" ".repeat(2 * depth) + show(lo, hi));
        if (lo == hi) return;                     // one item: nothing to split
        int mid = lo + (hi - lo) / 2;
        split(lo, mid, depth + 1);                // left half
        split(mid + 1, hi, depth + 1);            // right half
    }

    public static void main(String[] args) {
        split(0, a.length - 1, 0);
    }
}

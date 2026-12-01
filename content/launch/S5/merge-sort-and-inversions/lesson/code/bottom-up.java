public class Main {
    public static void main(String[] args) {
        int[] a = {29, 3, 71, 40, 3, 18, 55, 12, 64, 7};
        int n = a.length;
        int[] tmp = new int[n];                   // one buffer, made once
        long moves = 0;                           // items written into tmp
        for (int width = 1; width < n; width *= 2) {
            // Merge runs a[lo..mid] and a[mid+1..hi], each up to width long.
            for (int lo = 0; lo + width < n; lo += 2 * width) {
                int mid = lo + width - 1, hi = Math.min(lo + 2 * width - 1, n - 1);
                int i = lo, j = mid + 1, k = lo;
                while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
                while (i <= mid) tmp[k++] = a[i++];
                while (j <= hi) tmp[k++] = a[j++];
                for (k = lo; k <= hi; k++) a[k] = tmp[k];
                moves += hi - lo + 1;
            }
            StringBuilder sb = new StringBuilder("after width " + width + ":");
            for (int v : a) sb.append(" ").append(v);
            System.out.println(sb);
        }
        System.out.println("moves = " + moves);
    }
}

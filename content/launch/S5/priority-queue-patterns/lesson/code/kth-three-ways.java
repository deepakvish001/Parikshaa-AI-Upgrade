import java.util.*;

public class Main {
    // Quickselect: put the value that belongs at index t (in falling order) there.
    // Java has no nth_element, so we write a small one with a middle pivot.
    static int select(int[] q, int t) {
        int lo = 0, hi = q.length - 1;
        while (lo < hi) {
            int pivot = q[(lo + hi) >>> 1], i = lo, j = hi;
            while (i <= j) {
                while (q[i] > pivot) i++;   // falling order: bigger values go left
                while (q[j] < pivot) j--;
                if (i <= j) { int tmp = q[i]; q[i] = q[j]; q[j] = tmp; i++; j--; }
            }
            if (t <= j) hi = j; else if (t >= i) lo = i; else return q[t];
        }
        return q[t];
    }

    // The 1000th largest of 200000 values, three ways. All three must agree.
    public static void main(String[] args) {
        int n = 200000, k = 1000;
        int[] a = new int[n];
        long x = 31;
        for (int i = 0; i < n; i++) { x = (x * 1103515245L + 12345) % 2147483648L; a[i] = (int) (x % 1000000007); }

        // 1. Sort everything: O(n log n), and you get the whole order.
        int[] s = a.clone();
        Arrays.sort(s);  // ascending, so the k-th largest is at n - k
        int bySort = s[n - k];

        // 2. Min-heap of size k: O(n log k), O(k) memory, works on a stream.
        PriorityQueue<Integer> h = new PriorityQueue<>();
        for (int v : a) {
            if (h.size() < k) h.offer(v);
            else if (v > h.peek()) { h.poll(); h.offer(v); }
        }
        int byHeap = h.peek();

        // 3. Quickselect: O(n) on average.
        int bySelect = select(a.clone(), k - 1);

        StringBuilder out = new StringBuilder();
        out.append("sort: ").append(bySort).append("\n");
        out.append("heap: ").append(byHeap).append("\n");
        out.append("quickselect: ").append(bySelect).append("\n");
        out.append("all agree: ").append(bySort == byHeap && byHeap == bySelect ? "yes" : "no").append("\n");
        System.out.print(out);
    }
}

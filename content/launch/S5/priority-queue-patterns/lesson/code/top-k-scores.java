import java.util.*;

public class Main {
    // Worked example 1: the 4 highest scores with a min-heap of size 4.
    // The top of the min-heap is the smallest score we keep: the next to throw away.
    static String kept(PriorityQueue<Integer> pq) {
        PriorityQueue<Integer> c = new PriorityQueue<>(pq);  // a copy
        StringBuilder s = new StringBuilder();
        while (!c.isEmpty()) { if (s.length() > 0) s.append(" "); s.append(c.poll()); }
        return s.toString();
    }

    public static void main(String[] args) {
        int[] scores = {48, 112, 7, 95, 63, 130, 88, 21, 101, 59, 77, 140, 34, 99, 120};
        int k = 4;
        PriorityQueue<Integer> pq = new PriorityQueue<>();  // min-heap
        StringBuilder out = new StringBuilder();
        for (int s : scores) {
            String what;
            if (pq.size() < k) { pq.offer(s); what = "push"; }
            else if (s > pq.peek()) { what = "drop " + pq.peek() + ", push"; pq.poll(); pq.offer(s); }
            else what = "skip";
            out.append("read ").append(s).append(": ").append(what).append("; kept ").append(kept(pq)).append("\n");
        }
        ArrayList<Integer> top = new ArrayList<>();
        while (!pq.isEmpty()) top.add(pq.poll());
        Collections.reverse(top);
        out.append("top ").append(k).append(":");
        for (int x : top) out.append(" ").append(x);
        out.append("\n");

        // The same idea on 1000000 values, checked against a full sort.
        int n = 1000000, K = 10;
        long[] a = new long[n];
        long x = 2026;
        for (int i = 0; i < n; i++) { x = (x * 1103515245L + 12345) % 2147483648L; a[i] = x % 1000000000; }
        PriorityQueue<Long> h = new PriorityQueue<>();
        int replaced = 0;
        for (long v : a) {
            if (h.size() < K) h.offer(v);
            else if (v > h.peek()) { h.poll(); h.offer(v); replaced++; }
        }
        long[] byHeap = new long[K];
        for (int i = K - 1; i >= 0; i--) byHeap[i] = h.poll();
        Arrays.sort(a);  // ascending: the largest are at the end
        boolean same = true;
        for (int i = 0; i < K; i++) if (byHeap[i] != a[n - 1 - i]) same = false;
        out.append("top ").append(K).append(" of ").append(n).append(" by heap:");
        for (long v : byHeap) out.append(" ").append(v);
        out.append("\n");
        out.append("replacements: ").append(replaced).append(", same as full sort: ").append(same ? "yes" : "no").append("\n");
        System.out.print(out);
    }
}

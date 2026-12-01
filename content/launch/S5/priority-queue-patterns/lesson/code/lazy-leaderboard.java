import java.util.*;

public class Main {
    // Lazy deletion: scores change, and after each change we want the leader
    // (highest score; on a tie, the smaller player id).
    // Heap way: push every new {score, id}; old entries stay inside. When an old
    // entry reaches the top, we see it is stale and pop it then.
    public static void main(String[] args) {
        int players = 5;
        int[][] upd = {{0, 40}, {1, 55}, {2, 55}, {1, 30}, {3, 70}, {3, 20}, {2, 10}, {4, 54}, {0, 60}};
        int[] cur = new int[players];
        // Leader first: higher score first, then smaller id.
        Comparator<int[]> lead = (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]);
        PriorityQueue<int[]> pq = new PriorityQueue<>(lead);
        TreeSet<int[]> set = new TreeSet<>(lead);  // the other way: remove the old entry for real
        for (int p = 0; p < players; p++) { pq.offer(new int[]{0, p}); set.add(new int[]{0, p}); }
        StringBuilder out = new StringBuilder();
        int stale = 0;
        for (int[] u : upd) {
            int p = u[0], s = u[1];
            set.remove(new int[]{cur[p], p});  // found by the comparator, not by reference
            cur[p] = s;
            set.add(new int[]{s, p});
            pq.offer(new int[]{s, p});
            while (cur[pq.peek()[1]] != pq.peek()[0]) { pq.poll(); stale++; }  // skip stale tops
            int[] h = pq.peek(), t = set.first();
            out.append("player ").append(p).append(" -> ").append(s).append(": leader ").append(h[1])
               .append(" with ").append(h[0]).append(" (multiset says ").append(t[1]).append(" with ").append(t[0]).append(")\n");
        }
        out.append("stale entries popped: ").append(stale).append(", still in the heap: ").append(pq.size()).append("\n");
        System.out.print(out);
    }
}

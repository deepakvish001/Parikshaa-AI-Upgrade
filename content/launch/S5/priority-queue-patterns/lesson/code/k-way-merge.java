import java.util.*;

public class Main {
    // Worked example 2: merge k sorted lists with a min-heap of {value, list, index}.
    // The heap holds at most one entry per list: the front of that list.
    public static void main(String[] args) {
        int[][] lists = {{3, 9, 14, 22, 30}, {1, 9, 17}, {5, 6, 25, 26, 27, 40}};
        int k = lists.length;
        // Compare the value first, then the list. Integer.compare, never a[0] - b[0].
        Comparator<int[]> cmp = (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]);
        PriorityQueue<int[]> pq = new PriorityQueue<>(cmp);
        for (int i = 0; i < k; i++)
            if (lists[i].length > 0) pq.offer(new int[]{lists[i][0], i, 0});
        StringBuilder out = new StringBuilder();
        StringBuilder merged = new StringBuilder("merged:");
        while (!pq.isEmpty()) {
            int[] t = pq.poll();
            int v = t[0], li = t[1], idx = t[2];
            merged.append(" ").append(v);
            out.append("take ").append(v).append(" from list ").append(li);
            if (idx + 1 < lists[li].length) {
                pq.offer(new int[]{lists[li][idx + 1], li, idx + 1});
                out.append(", push ").append(lists[li][idx + 1]);
            } else {
                out.append(", list ").append(li).append(" is done");
            }
            out.append("\n");
        }
        out.append(merged).append("\n");

        // 1000 lists of 1000 values each: N = 1000000, cost O(N log k).
        int K = 1000, M = 1000;
        int[][] big = new int[K][M];
        int[] all = new int[K * M];
        long x = 7;
        int p = 0;
        for (int[] l : big) {
            for (int j = 0; j < M; j++) { x = (x * 1103515245L + 12345) % 2147483648L; l[j] = (int) (x % 1000000); }
            Arrays.sort(l);
            for (int v : l) all[p++] = v;
        }
        PriorityQueue<int[]> h = new PriorityQueue<>(cmp);
        for (int i = 0; i < K; i++) h.offer(new int[]{big[i][0], i, 0});
        int[] res = new int[K * M];
        int r = 0, maxSize = 0;
        while (!h.isEmpty()) {
            maxSize = Math.max(maxSize, h.size());
            int[] t = h.poll();
            res[r++] = t[0];
            if (t[2] + 1 < M) h.offer(new int[]{big[t[1]][t[2] + 1], t[1], t[2] + 1});
        }
        Arrays.sort(all);
        out.append("merged ").append(r).append(" values, largest heap size ").append(maxSize)
           .append(", same as full sort: ").append(Arrays.equals(res, all) ? "yes" : "no").append("\n");
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

public class Main {
    // count[i] pieces worth price[i] each. Return the smallest total value that must be taken out.
    static long leastLoss(int[] count, int[] price) {
        int n = count.length;
        int[][] order = new int[n][];
        for (int i = 0; i < n; i++) order[i] = new int[] {price[i], count[i]};
        java.util.Arrays.sort(order, (a, b) -> Integer.compare(b[1], a[1]));
        java.util.PriorityQueue<int[]> heap = new java.util.PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));
        long lost = 0;
        int at = 0, level = order[0][1];
        while (level > 0 && (at < n || !heap.isEmpty())) {
            if (heap.isEmpty()) level = Math.min(level, order[at][1]);
            while (at < n && order[at][1] >= level) {
                heap.add(order[at]);  // viz: push
                at++;
            }
            int[] top = heap.poll();
            lost += (long) top[0] * (top[1] - level);  // viz: pop
            level--;
        }
        for (int[] tray : heap) lost += (long) tray[0] * tray[1];  // viz: empty
        for (; at < n; at++) lost += (long) order[at][0] * order[at][1];
        return lost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] count = new int[n];
        int[] price = new int[n];
        for (int i = 0; i < n; i++) count[i] = in.nextInt();
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        System.out.println(leastLoss(count, price));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

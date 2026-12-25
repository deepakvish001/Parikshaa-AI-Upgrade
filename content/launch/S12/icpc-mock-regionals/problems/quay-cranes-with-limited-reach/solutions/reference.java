import java.io.*;
import java.util.*;

public class Main {
    static boolean feasible(long t, int[][] bays, int[][] cranes) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        int j = 0;
        for (int[] bay : bays) {
            while (j < cranes.length && cranes[j][0] <= bay[0]) {
                if (t >= cranes[j][2]) heap.add(new long[] {cranes[j][1], t / cranes[j][2]});
                j++;
            }
            long need = bay[1];
            while (need > 0) {
                long[] top = heap.peek();
                if (top == null) return false;
                if (top[0] < bay[0]) {
                    heap.poll();
                    continue;
                }
                long take = Math.min(top[1], need);
                need -= take;
                top[1] -= take;
                if (top[1] == 0) heap.poll();
            }
        }
        return true;
    }

    // bays: {x, q}. cranes: {l, r, s}. Return the minutes, or -1.
    static long fastestUnload(int[][] bays, int[][] cranes) {
        Arrays.sort(bays, (a, b) -> Integer.compare(a[0], b[0]));
        Arrays.sort(cranes, (a, b) -> Integer.compare(a[0], b[0]));
        long total = 0, slowest = 0;
        for (int[] b : bays) total += b[1];
        for (int[] c : cranes) slowest = Math.max(slowest, c[2]);
        long low = 1, high = total * slowest;
        if (!feasible(high, bays, cranes)) return -1;
        while (low < high) {
            long mid = (low + high) / 2;
            boolean ok = feasible(mid, bays, cranes);  // viz: try
            if (ok) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] bays = new int[n][];
        for (int i = 0; i < n; i++) bays[i] = new int[] {in.nextInt(), in.nextInt()};
        int[][] cranes = new int[m][];
        for (int i = 0; i < m; i++) cranes[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(fastestUnload(bays, cranes));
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

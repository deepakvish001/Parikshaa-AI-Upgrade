import java.io.*;
import java.util.*;

public class Main {
    // cables: {u, v, w, g}. Return the smallest total units from box 1 to box n, or -1.
    static long cheapestCall(int n, int[][] cables) {
        if (n == 1) return 0;
        long[] all = new long[cables.length * 2];
        for (int i = 0; i < cables.length; i++) {
            all[2 * i] = ((long) cables[i][0] << 30) + cables[i][3];
            all[2 * i + 1] = ((long) cables[i][1] << 30) + cables[i][3];
        }
        Arrays.sort(all);
        int k = 0;
        for (int i = 0; i < all.length; i++)
            if (k == 0 || all[k - 1] != all[i]) all[k++] = all[i];
        List<long[]>[] near = new List[k];
        for (int i = 0; i < k; i++) near[i] = new ArrayList<>(2);
        for (int[] c : cables) {
            int a = Arrays.binarySearch(all, 0, k, ((long) c[0] << 30) + c[3]);
            int b = Arrays.binarySearch(all, 0, k, ((long) c[1] << 30) + c[3]);
            near[a].add(new long[] {b, c[2]});
            near[b].add(new long[] {a, c[2]});
        }
        for (int i = 0; i + 1 < k; i++)
            if (all[i] >> 30 == all[i + 1] >> 30) {
                near[i].add(new long[] {i + 1, all[i + 1] - all[i]});
                near[i + 1].add(new long[] {i, 0});
            }
        if (k == 0 || all[0] >> 30 != 1) return -1;
        long[] dist = new long[k];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {all[0] - (1L << 30), 0});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int s = (int) top[1];
            if (dist[s] >= 0) continue;
            dist[s] = d;  // viz: pop
            if (all[s] >> 30 == n) return d;
            for (long[] e : near[s])
                if (dist[(int) e[0]] < 0) heap.add(new long[] {d + e[1], e[0]});
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] cables = new int[m][4];
        for (int[] c : cables)
            for (int j = 0; j < 4; j++) c[j] = in.nextInt();
        System.out.println(cheapestCall(n, cables));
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

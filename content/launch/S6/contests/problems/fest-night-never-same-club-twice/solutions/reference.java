import java.io.*;
import java.util.*;

public class Main {
    // Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Return the minutes or -1.
    static long quickestWalk(int n, int[] u, int[] v, int[] w, int[] c) {
        java.util.ArrayList<java.util.ArrayList<int[]>> lanes = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) lanes.add(new java.util.ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            lanes.get(u[i]).add(new int[] {v[i], w[i], c[i]});
            lanes.get(v[i]).add(new int[] {u[i], w[i], c[i]});
        }
        int[] arrivals = new int[n + 1];
        int[] cameBy = new int[n + 1];
        java.util.PriorityQueue<long[]> queue = new java.util.PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        queue.add(new long[] {0, 1, 0});
        while (!queue.isEmpty()) {
            long[] top = queue.poll();
            long time = top[0];
            int at = (int) top[1], club = (int) top[2];
            if (arrivals[at] == 2 || (arrivals[at] == 1 && cameBy[at] == club)) continue;
            arrivals[at]++;
            cameBy[at] = club;  // viz: open
            if (at == n) return time;
            for (int[] lane : lanes.get(at))
                if (lane[2] != club && arrivals[lane[0]] < 2) queue.add(new long[] {time + lane[1], lane[0], lane[2]});
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] u = new int[m];
        int[] v = new int[m];
        int[] w = new int[m];
        int[] c = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(quickestWalk(n, u, v, w, c));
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

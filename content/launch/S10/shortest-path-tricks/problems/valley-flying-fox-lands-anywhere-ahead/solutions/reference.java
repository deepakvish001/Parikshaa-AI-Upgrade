import java.io.*;
import java.util.*;

public class Main {
    static int findOpen(int[] skip, int x) {
        while (skip[x] != x) {
            skip[x] = skip[skip[x]];
            x = skip[x];
        }
        return x;
    }

    // walk, cost, low, high are 1-indexed. Return the times of stations 1..n.
    static long[] arrivalTimes(int n, int[] walk, int[] cost, int[] low, int[] high) {
        long[] arrive = new long[n + 1];
        Arrays.fill(arrive, -1);
        int[] skip = new int[n + 2];
        for (int i = 0; i < n + 2; i++) skip[i] = i;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long t = top[0];
            int x = (int) top[2];
            boolean slide = top[1] == 1;
            int j = slide ? findOpen(skip, low[x]) : x;
            int last = slide ? high[x] : x;
            if (!slide && arrive[x] >= 0) continue;
            while (j <= last) {
                arrive[j] = t;  // viz: settle
                skip[j] = j + 1;
                if (j < n && walk[j] >= 0 && arrive[j + 1] < 0) heap.add(new long[] {t + walk[j], 0, j + 1});
                if (j > 1 && walk[j - 1] >= 0 && arrive[j - 1] < 0) heap.add(new long[] {t + walk[j - 1], 0, j - 1});
                heap.add(new long[] {t + cost[j], 1, j});
                j = findOpen(skip, j + 1);
            }
        }
        return Arrays.copyOfRange(arrive, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] walk = new int[n + 1], cost = new int[n + 1], low = new int[n + 1], high = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            walk[i] = in.nextInt();
            cost[i] = in.nextInt();
            low[i] = in.nextInt();
            high[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long t : arrivalTimes(n, walk, cost, low, high)) text.append(t).append(' ');
        System.out.println(text.toString().trim());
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

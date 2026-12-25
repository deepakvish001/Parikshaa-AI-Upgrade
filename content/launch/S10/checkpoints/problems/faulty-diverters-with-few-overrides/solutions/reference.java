import java.io.*;
import java.util.*;

public class Main {
    // faulty.charAt(0) is junction 1; belts holds {u, v, w}. Return T or -1.
    static long guaranteedTime(int n, int k, String faulty, int[][] belts) {
        int wide = k + 1;
        List<List<int[]>> back = new ArrayList<>();
        for (int i = 0; i <= n; i++) back.add(new ArrayList<>());
        int[] out = new int[n + 1];
        for (int[] b : belts) {
            back.get(b[1]).add(new int[] {b[0], b[2]});
            out[b[0]]++;
        }
        long[] best = new long[(n + 1) * wide], worst = new long[(n + 1) * wide];
        int[] seen = new int[(n + 1) * wide];
        Arrays.fill(best, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int j = 0; j < wide; j++) relax(best, heap, n * wide + j, 0);
        int goal = wide + k;
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int state = (int) top[1];
            if (d > best[state]) continue;
            if (state == goal) return d;
            int v = state / wide, j = state % wide;  // viz: pop
            for (int[] b : back.get(v)) {
                int u = b[0], w = b[1];
                if (u == n) continue;
                int here = u * wide + j;
                if (faulty.charAt(u - 1) == '0') {
                    relax(best, heap, here, d + w);
                    continue;
                }
                if (j < k) relax(best, heap, here + 1, d + w);
                seen[here]++;
                worst[here] = Math.max(worst[here], d + w);
                if (seen[here] == out[u]) relax(best, heap, here, worst[here]);
            }
        }
        return -1;
    }
    static void relax(long[] best, PriorityQueue<long[]> heap, int state, long value) {
        if (value < best[state]) {
            best[state] = value;
            heap.add(new long[] {value, state});
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        String faulty = in.next();
        int[][] belts = new int[m][3];
        for (int[] b : belts) {
            b[0] = in.nextInt();
            b[1] = in.nextInt();
            b[2] = in.nextInt();
        }
        System.out.println(guaranteedTime(n, k, faulty, belts));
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

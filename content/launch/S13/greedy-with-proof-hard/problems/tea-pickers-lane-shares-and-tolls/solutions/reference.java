import java.io.*;
import java.util.*;

public class Main {
    // Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
    static long[] bestHarvest(int n, int m, int[] parent, int[] toll, int[][] shares) {
        List<PriorityQueue<Long>> heaps = new ArrayList<>();  // negated gains, without the shift
        for (int v = 0; v <= n; v++) heaps.add(null);
        long[] shift = new long[n + 1];    // to be added to every gain of the heap
        long[] forever = new long[n + 1];  // the gain of every later picker
        for (int v = n; v >= 2; v--) {
            PriorityQueue<Long> heap = heaps.get(v);
            if (heap == null) heap = new PriorityQueue<>();
            long[] gains = new long[shares[v].length];
            for (int i = 0; i < gains.length; i++) {
                if (!heap.isEmpty() && shift[v] - heap.peek() > forever[v]) {
                    gains[i] = shift[v] - heap.poll() + shares[v][i];
                } else {
                    gains[i] = forever[v] + shares[v][i];
                }
            }
            for (long gain : gains) heap.add(shift[v] - gain);
            shift[v] -= toll[v];
            forever[v] -= toll[v];
            int up = parent[v];  // viz: join
            PriorityQueue<Long> large = heaps.get(up);
            heaps.set(v, null);
            if (large == null) {
                heaps.set(up, heap);
                shift[up] = shift[v];
                forever[up] = forever[v];
                continue;
            }
            long largeShift = shift[up], smallShift = shift[v];
            if (large.size() < heap.size()) {
                PriorityQueue<Long> other = large;
                large = heap;
                heap = other;
                largeShift = shift[v];
                smallShift = shift[up];
            }
            for (long x : heap) large.add(x - smallShift + largeShift);
            heaps.set(up, large);
            shift[up] = largeShift;
            forever[up] = Math.max(forever[up], forever[v]);
        }
        long[] answers = new long[m];
        long total = 0;
        PriorityQueue<Long> heap = heaps.get(1);
        for (int k = 0; k < m; k++) {
            if (!heap.isEmpty() && shift[1] - heap.peek() > forever[1]) {
                total += shift[1] - heap.poll();
            } else {
                total += forever[1];
            }
            answers[k] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], toll = new int[n + 1];
        int[][] shares = new int[n + 1][0];
        for (int v = 2; v <= n; v++) {
            parent[v] = in.nextInt();
            toll[v] = in.nextInt();
            shares[v] = new int[in.nextInt()];
            for (int i = 0; i < shares[v].length; i++) shares[v][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : bestHarvest(n, m, parent, toll, shares)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

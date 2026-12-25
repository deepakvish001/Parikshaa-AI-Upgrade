import java.io.*;
import java.util.*;

public class Main {
    // pair i joins students a[i] and b[i] with w[i] pages (i = 0..m-1). Return {strength, students}.
    static long[] bestGroup(int n, int m, int[] a, int[] b, int[] w) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        long[] support = new long[n + 1];
        for (int i = 0; i < m; i++) {
            near.get(a[i]).add(new int[] {b[i], w[i]});
            near.get(b[i]).add(new int[] {a[i], w[i]});
            support[a[i]] += w[i];
            support[b[i]] += w[i];
        }
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int i = 1; i <= n; i++) heap.add(new long[] {support[i], i});
        boolean[] gone = new boolean[n + 1];
        long best = -1;
        int size = 0, left = n;
        while (left > 0) {
            long[] top = heap.poll();
            long low = top[0];
            int u = (int) top[1];
            if (gone[u] || low != support[u]) continue;
            if (low > best) {
                best = low;
                size = left;  // viz: record
            }
            gone[u] = true;
            left--;  // viz: remove
            for (int[] link : near.get(u)) {
                int v = link[0];
                if (gone[v]) continue;
                support[v] -= link[1];
                heap.add(new long[] {support[v], v});
            }
        }
        return new long[] {best, size};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        int[] w = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        long[] answer = bestGroup(n, m, a, b, w);
        System.out.println(answer[0] + " " + answer[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    // lane i joins a[i] and b[i], costs len[i] and needs rail height h[i]. Return the least effort or -1.
    static long cheapestTrip(int n, int[] a, int[] b, int[] len, int[] h, int up, int down) {
        if (n == 1) return 0;
        int m = a.length;
        long big = 2000000;
        long[] all = new long[2 * m];
        for (int i = 0; i < m; i++) {
            all[2 * i] = a[i] * big + h[i];
            all[2 * i + 1] = b[i] * big + h[i];
        }
        Arrays.sort(all);
        int k = 0;
        for (int i = 0; i < 2 * m; i++)
            if (k == 0 || all[k - 1] != all[i]) all[k++] = all[i];
        int edges = 2 * m + 2 * k;
        int[] head = new int[k], next = new int[edges], to = new int[edges];
        long[] weight = new long[edges];
        Arrays.fill(head, -1);
        int e = 0;
        for (int i = 0; i < m; i++) {
            int p = Arrays.binarySearch(all, 0, k, a[i] * big + h[i]);
            int q = Arrays.binarySearch(all, 0, k, b[i] * big + h[i]);
            to[e] = q; weight[e] = len[i]; next[e] = head[p]; head[p] = e++;
            to[e] = p; weight[e] = len[i]; next[e] = head[q]; head[q] = e++;
        }
        for (int i = 0; i + 1 < k; i++)
            if (all[i] / big == all[i + 1] / big) {
                long gap = all[i + 1] - all[i];
                to[e] = i + 1; weight[e] = gap * up; next[e] = head[i]; head[i] = e++;
                to[e] = i; weight[e] = gap * down; next[e] = head[i + 1]; head[i + 1] = e++;
            }
        long[] dist = new long[k];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int i = 0; i < k; i++)
            if (all[i] / big == 1) {
                dist[i] = 0;
                heap.add(new long[] {0, i});
            }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            if (all[x] / big == n) return d;  // viz: done
            for (int j = head[x]; j >= 0; j = next[j])
                if (d + weight[j] < dist[to[j]]) {
                    dist[to[j]] = d + weight[j];  // viz: relax
                    heap.add(new long[] {dist[to[j]], to[j]});
                }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), up = in.nextInt(), down = in.nextInt();
        int[] a = new int[m], b = new int[m], len = new int[m], h = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            len[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        System.out.println(cheapestTrip(n, a, b, len, h, up, down));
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

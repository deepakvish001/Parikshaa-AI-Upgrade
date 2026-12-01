import java.io.*;
import java.util.*;

// Bug: the heap is ordered by the END minute, the usual order for "is anything still running?". It
// then answers with the running show that ends first, which is not always the shortest one.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[][] shows = new long[n][2];
        for (int i = 0; i < n; i++) {
            shows[i][0] = in.nextLong();
            shows[i][1] = in.nextLong();
        }
        long[] times = new long[q];
        for (int j = 0; j < q; j++) times[j] = in.nextLong();
        Arrays.sort(shows, (a, b) -> Long.compare(a[0], b[0]));
        Integer[] order = new Integer[q];
        for (int j = 0; j < q; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> Long.compare(times[a], times[b]));
        long[] ans = new long[q];
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[1], b[1]));
        int k = 0;
        for (int j : order) {
            long t = times[j];
            while (k < n && shows[k][0] <= t) {
                heap.add(new long[] {shows[k][1] - shows[k][0] + 1, shows[k][1]});
                k++;
            }
            while (!heap.isEmpty() && heap.peek()[1] < t) heap.poll();
            ans[j] = heap.isEmpty() ? -1 : heap.peek()[0];
        }
        StringBuilder sb = new StringBuilder();
        for (long a : ans) sb.append(a).append('\n');
        System.out.print(sb);
    }
}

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

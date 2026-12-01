import java.io.*;
import java.util.*;

public class Main {
    // Answer the visitors in order of arrival time. Shows that have started wait in a min-heap keyed by
    // length; a show that has already ended is thrown away only when it reaches the top (lazy deletion).
    static long[] shortestShows(long[] l, long[] r, long[] times) {
        int n = l.length, q = times.length;
        Integer[] byStart = new Integer[n];
        for (int i = 0; i < n; i++) byStart[i] = i;
        Arrays.sort(byStart, (a, b) -> Long.compare(l[a], l[b]));
        Integer[] order = new Integer[q];
        for (int j = 0; j < q; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> Long.compare(times[a], times[b]));
        long[] ans = new long[q];
        // {length, end}: the smallest length on top (Java's PriorityQueue is a min-heap)
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        int k = 0;
        for (int j : order) {
            long t = times[j];
            while (k < n && l[byStart[k]] <= t) {
                int s = byStart[k];
                heap.add(new long[] {r[s] - l[s] + 1, r[s]});  // viz: push
                k++;
            }
            while (!heap.isEmpty() && heap.peek()[1] < t) {
                heap.poll();  // viz: drop
            }
            ans[j] = heap.isEmpty() ? -1 : heap.peek()[0];  // viz: answer
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] l = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        long[] times = new long[q];
        for (int j = 0; j < q; j++) times[j] = in.nextLong();
        long[] ans = shortestShows(l, r, times);
        StringBuilder sb = new StringBuilder();
        for (long a : ans) sb.append(a).append('\n');
        System.out.print(sb);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

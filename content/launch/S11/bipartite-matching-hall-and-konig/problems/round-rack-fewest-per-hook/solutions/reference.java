import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(long[][] jobs, int c) {
        PriorityQueue<Long> waiting = new PriorityQueue<>();
        int i = 0;
        long hook = 0;
        while (i < jobs.length || !waiting.isEmpty()) {
            if (waiting.isEmpty()) hook = jobs[i][0];
            while (i < jobs.length && jobs[i][0] <= hook) waiting.add(jobs[i++][1]);
            for (int s = 0; s < c && !waiting.isEmpty(); s++) {
                if (waiting.peek() < hook) return false;
                waiting.poll();
            }
            hook++;  // viz: hook
        }
        return true;
    }
    // arcs[i] = {l, r}, going forward from l to r. Return the smallest c.
    static int fewestPerHook(long n, long[][] arcs) {
        long[][] jobs = new long[2 * arcs.length][];
        for (int i = 0; i < arcs.length; i++) {
            long l = arcs[i][0], end = arcs[i][1] >= l ? arcs[i][1] : arcs[i][1] + n;
            jobs[2 * i] = new long[] {l, end};
            jobs[2 * i + 1] = new long[] {l + n, end + n};
        }
        Arrays.sort(jobs, (x, y) -> Long.compare(x[0], y[0]));
        int low = (int) ((arcs.length + n - 1) / n), high = arcs.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (enough(jobs, mid)) high = mid;  // viz: try
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        long[][] arcs = new long[k][2];
        for (long[] a : arcs) {
            a[0] = in.nextLong();
            a[1] = in.nextLong();
        }
        System.out.println(fewestPerHook(n, arcs));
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

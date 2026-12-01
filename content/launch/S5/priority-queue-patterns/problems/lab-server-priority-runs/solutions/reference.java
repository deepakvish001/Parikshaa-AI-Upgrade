import java.io.*;
import java.util.*;

public class Main {
    static long wait;

    // Returns the run order (ids from 1) and puts the total waiting time into wait.
    static int[] runOrder(long[] a, long[] d, int[] p) {
        int n = a.length;
        // Jobs in order of arrival (ties by id), so we can let them in one by one as time passes.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> a[x] != a[y] ? Long.compare(a[x], a[y]) : Integer.compare(x, y));
        // The waiting room. The top is the job to run next: highest priority, then earliest
        // arrival, then smallest id. Every comparison uses compare(), never a subtraction.
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> {
            if (p[x] != p[y]) return Integer.compare(p[y], p[x]);
            if (a[x] != a[y]) return Long.compare(a[x], a[y]);
            return Integer.compare(x, y);
        });
        long t = 0;
        int ptr = 0;
        wait = 0;
        int[] done = new int[n];
        int cnt = 0;
        while (cnt < n) {
            if (heap.isEmpty() && a[order[ptr]] > t) {
                // Nobody is waiting: the server sits idle until the next job arrives.
                t = a[order[ptr]];  // viz: idle
            }
            while (ptr < n && a[order[ptr]] <= t) {
                int j = order[ptr];
                heap.add(j);  // viz: join
                ptr++;
            }
            int i = heap.poll();
            wait += t - a[i];
            t += d[i];  // viz: run
            done[cnt++] = i + 1;
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], d = new long[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            d[i] = in.nextLong();
            p[i] = in.nextInt();
        }
        int[] done = runOrder(a, d, p);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(done[i]);
        }
        out.append('\n').append(wait).append('\n');
        System.out.print(out);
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

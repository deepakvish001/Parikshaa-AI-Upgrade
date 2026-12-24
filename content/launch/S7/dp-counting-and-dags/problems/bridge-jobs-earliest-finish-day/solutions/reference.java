import java.io.*;
import java.util.*;

public class Main {
    // job i takes d[i - 1] days; job b[j] waits for job a[j]. Return the days needed for all jobs.
    static long finishDay(int[] d, int[] a, int[] b) {
        int n = d.length;
        int[] head = new int[n + 1];
        int[] next = new int[a.length];
        int[] waiting = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < a.length; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            waiting[b[i]]++;
        }
        long[] start = new long[n + 1];
        int[] order = new int[n];
        int size = 0;
        for (int u = 1; u <= n; u++)
            if (waiting[u] == 0) order[size++] = u;
        long best = 0;
        for (int at = 0; at < size; at++) {
            int u = order[at];
            long end = start[u] + d[u - 1];
            best = Math.max(best, end);  // viz: done
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = b[e];
                start[v] = Math.max(start[v], end);
                if (--waiting[v] == 0) order[size++] = v;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(finishDay(d, a, b));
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

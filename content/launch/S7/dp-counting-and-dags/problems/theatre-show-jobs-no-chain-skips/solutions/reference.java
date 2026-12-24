import java.io.*;
import java.util.*;

public class Main {
    // job i takes d[i - 1] days; b[j] waits for a[j]. Return the jobs on every longest chain, increasing.
    static int[] mustJobs(int[] d, int[] a, int[] b) {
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
        int[] order = new int[n];
        int size = 0;
        for (int u = 1; u <= n; u++)
            if (waiting[u] == 0) order[size++] = u;
        long[] start = new long[n + 1];
        long[] tail = new long[n + 1];
        for (int at = 0; at < size; at++) {
            int u = order[at];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = b[e];
                start[v] = Math.max(start[v], start[u] + d[u - 1]);
                if (--waiting[v] == 0) order[size++] = v;
            }
        }
        long longest = 0;
        for (int at = n - 1; at >= 0; at--) {
            int u = order[at];
            for (int e = head[u]; e >= 0; e = next[e]) tail[u] = Math.max(tail[u], tail[b[e]]);
            tail[u] += d[u - 1];
            longest = Math.max(longest, start[u] + tail[u]);
        }
        List<long[]> critical = new ArrayList<>();
        for (int u = 1; u <= n; u++)
            if (start[u] + tail[u] == longest) critical.add(new long[] {start[u], u});
        critical.sort((x, y) -> Long.compare(x[0], y[0]));
        boolean[] keep = new boolean[n + 1];
        int count = 0;
        long reach = 0;
        for (int i = 0; i < critical.size(); i++) {
            int u = (int) critical.get(i)[1];
            long end = start[u] + d[u - 1];
            long later = i + 1 < critical.size() ? critical.get(i + 1)[0] : longest;
            if (reach <= start[u] && end <= later) { keep[u] = true; count++; }  // viz: check
            reach = Math.max(reach, end);
        }
        int[] found = new int[count];
        int at = 0;
        for (int u = 1; u <= n; u++)
            if (keep[u]) found[at++] = u;
        return found;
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
        int[] found = mustJobs(d, a, b);
        StringBuilder text = new StringBuilder();
        for (int v : found) text.append(text.length() > 0 ? " " : "").append(v);
        System.out.println(found.length);
        System.out.println(text);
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

import java.io.*;
import java.util.*;

public class Main {
    static int ringZones(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], deg = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < m; i++) {
            to[e] = b[i];
            next[e] = head[a[i]];
            head[a[i]] = e++;
            to[e] = a[i];
            next[e] = head[b[i]];
            head[b[i]] = e++;
            deg[a[i]]++;
            deg[b[i]]++;
        }
        boolean[] seen = new boolean[n + 1];
        int[] stack = new int[n];
        int ringed = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            int top = 0;
            stack[top++] = start;
            long hubs = 0, ends = 0;
            while (top > 0) {
                int u = stack[--top];
                hubs++;
                ends += deg[u];  // viz: pop
                for (int e = head[u]; e >= 0; e = next[e])
                    if (!seen[to[e]]) {
                        seen[to[e]] = true;
                        stack[top++] = to[e];
                    }
            }
            if (ends >= 2 * hubs) ringed++;
        }
        return ringed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(ringZones(n, a, b));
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

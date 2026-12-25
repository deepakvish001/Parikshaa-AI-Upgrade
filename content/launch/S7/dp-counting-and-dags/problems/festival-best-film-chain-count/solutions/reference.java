import java.io.*;
import java.util.*;

public class Main {
    // film i has score s[i - 1]; b[j] can follow a[j]. Return {best value, number of plans mod 1000000007}.
    static long[] bestPlans(int[] s, int[] a, int[] b) {
        long mod = 1000000007;
        int n = s.length;
        int[] head = new int[n + 1];
        int[] next = new int[a.length];
        int[] waiting = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < a.length; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            waiting[b[i]]++;
        }
        long[] before = new long[n + 1];
        long[] ways = new long[n + 1];
        Arrays.fill(ways, 1);
        int[] order = new int[n];
        int size = 0;
        for (int u = 1; u <= n; u++)
            if (waiting[u] == 0) order[size++] = u;
        for (int at = 0; at < size; at++) {
            int u = order[at];
            long total = before[u] + s[u - 1];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = b[e];
                if (total > before[v]) {
                    before[v] = total;
                    ways[v] = ways[u];
                } else if (total == before[v]) {
                    ways[v] = (ways[v] + ways[u]) % mod;
                }
                if (--waiting[v] == 0) order[size++] = v;  // viz: link
            }
        }
        long best = Long.MIN_VALUE;
        long count = 0;
        for (int u = 1; u <= n; u++) best = Math.max(best, before[u] + s[u - 1]);
        for (int u = 1; u <= n; u++)
            if (before[u] + s[u - 1] == best) count = (count + ways[u]) % mod;
        return new long[] {best, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] answer = bestPlans(s, a, b);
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

import java.io.*;
import java.util.*;

public class Main {
    // trail i goes from a[i] to b[i], with a[i] < b[i]. Return the routes from 1 to n mod 1000000007.
    static int countRoutes(int n, int[] a, int[] b) {
        int[] head = new int[n + 1];
        int[] next = new int[a.length];
        Arrays.fill(head, -1);
        for (int i = 0; i < a.length; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
        }
        long[] ways = new long[n + 1];
        ways[1] = 1;
        for (int u = 1; u <= n; u++) {
            for (int e = head[u]; e >= 0; e = next[e]) {
                ways[b[e]] = (ways[b[e]] + ways[u]) % 1000000007;  // viz: push
            }
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countRoutes(n, a, b));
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

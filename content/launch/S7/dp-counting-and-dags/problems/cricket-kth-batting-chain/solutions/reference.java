import java.io.*;
import java.util.*;

public class Main {
    // player b[j] may follow a[j]. Return the k-th chain from 1 to n, or an empty array if there is none.
    static int[] kthChain(int n, long k, int[] a, int[] b) {
        int[] start = new int[n + 2];
        for (int u : a) start[u + 1]++;
        for (int u = 1; u <= n; u++) start[u + 1] += start[u];
        int[] fill = start.clone();
        int[] to = new int[a.length];
        for (int i = 0; i < a.length; i++) to[fill[a[i]]++] = b[i];
        long[] ways = new long[n + 1];
        ways[n] = 1;
        for (int u = n - 1; u >= 1; u--) {
            Arrays.sort(to, start[u], start[u + 1]);
            for (int e = start[u]; e < start[u + 1]; e++) ways[u] = Math.min(k, ways[u] + ways[to[e]]);
        }
        if (ways[1] < k) return new int[0];
        int[] chain = new int[n];
        chain[0] = 1;
        int size = 1;
        while (chain[size - 1] != n) {
            int u = chain[size - 1];
            for (int e = start[u]; e < start[u + 1]; e++) {
                int v = to[e];
                if (k <= ways[v]) {  // viz: try
                    chain[size++] = v;
                    break;
                }
                k -= ways[v];
            }
        }
        return Arrays.copyOf(chain, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] chain = kthChain(n, k, a, b);
        StringBuilder text = new StringBuilder();
        for (int v : chain) text.append(text.length() > 0 ? " " : "").append(v);
        System.out.println(chain.length == 0 ? "-1" : text.toString());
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

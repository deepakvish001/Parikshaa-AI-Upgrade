import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size;

    static int root(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static void unite(int a, int b) {
        a = root(a);
        b = root(b);
        if (a == b) return;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a;
        size[a] += size[b];
    }

    // cut holds 1-based cable numbers. Return the cut off count after each cut.
    static int[] cutOff(int n, int[] u, int[] v, int[] cut) {
        parent = new int[n + 1];
        size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        boolean[] gone = new boolean[u.length];
        for (int c : cut) gone[c - 1] = true;
        for (int i = 0; i < u.length; i++)
            if (!gone[i]) unite(u[i], v[i]);
        int[] answer = new int[cut.length];
        for (int k = cut.length - 1; k >= 0; k--) {
            answer[k] = n - size[root(1)];  // viz: back
            int c = cut[k] - 1;
            unite(u[c], v[c]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m], cut = new int[q];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) cut[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : cutOff(n, u, v, cut)) out.append(x).append('\n');
        System.out.print(out);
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

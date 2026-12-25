import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    static long inverseOf(long value) {
        long result = 1, e = P - 2;
        while (e > 0) {
            if ((e & 1) == 1) result = result * value % P;
            value = value * value % P;
            e >>= 1;
        }
        return result;
    }

    // Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Return the answer mod P.
    static long libraryMinutes(int n, int[] a, int[] b, int[] x, int[] y) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], degree = new int[n + 1];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < a.length; i++) {
            to[edges] = b[i];
            next[edges] = head[a[i]];
            head[a[i]] = edges++;
            to[edges] = a[i];
            next[edges] = head[b[i]];
            head[b[i]] = edges++;
            degree[a[i]]++;
            degree[b[i]]++;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = next[e])
                if (to[e] != parent[v]) {
                    parent[to[e]] = v;
                    order[size++] = to[e];
                }
        }
        long hundred = inverseOf(100);
        long[] keep = new long[n + 1], konst = new long[n + 1], home = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            long stay = (100 - x[v] - y[v]) * hundred % P;
            long step = degree[v] > 0 ? stay * inverseOf(degree[v]) % P : 0;
            long left = degree[v] > 0 ? 1 : (1 - stay + P) % P;
            long extra = 1, back = y[v] * hundred % P;
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = to[e];
                if (u == parent[v]) continue;
                left = (left - step * keep[u] % P + P) % P;
                extra = (extra + step * konst[u]) % P;
                back = (back + step * home[u]) % P;
            }
            if (v == 1) {
                left = (left - back + P) % P;
                back = 0;
            }
            long solve = inverseOf(left);
            keep[v] = step * solve % P;
            konst[v] = extra * solve % P;
            home[v] = back * solve % P;  // viz: aisle
        }
        return konst[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n - 1], b = new int[n - 1], x = new int[n + 1], y = new int[n + 1];
        for (int i = 0; i < n - 1; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int v = 1; v <= n; v++) {
            x[v] = in.nextInt();
            y[v] = in.nextInt();
        }
        System.out.println(libraryMinutes(n, a, b, x, y));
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

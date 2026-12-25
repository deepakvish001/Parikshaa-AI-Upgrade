import java.io.*;
import java.util.*;

public class Main {
    // dish: the dish rooms; u[i], v[i]: cable i. Return the smallest number of vital cables.
    static int vitalLinks(int n, int[] dish, int[] u, int[] v) {
        int m = u.length;
        int[] first = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(first, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = v[i];
            next[2 * i] = first[u[i]];
            first[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            next[2 * i + 1] = first[v[i]];
            first[v[i]] = 2 * i + 1;
        }
        int[] below = new int[n + 1], disc = new int[n + 1], low = new int[n + 1], far = new int[n + 1];
        int[] via = new int[n + 1], st = new int[n + 1];
        for (int d : dish) below[d] = 1;
        int k = dish.length, timer = 1, total = 0, longest = 0, size = 1;
        disc[1] = low[1] = 1;
        via[1] = -1;
        st[0] = 1;
        while (size > 0) {
            int x = st[size - 1];
            int e = first[x];
            if (e >= 0) {
                first[x] = next[e];
                int y = to[e];
                if (e / 2 == via[x]) continue;
                if (disc[y] == 0) {
                    disc[y] = low[y] = ++timer;
                    via[y] = e / 2;
                    st[size++] = y;
                } else low[x] = Math.min(low[x], disc[y]);
                continue;
            }
            size--;
            if (size == 0) break;
            int p = st[size - 1];
            below[p] += below[x];
            low[p] = Math.min(low[p], low[x]);
            int w = low[x] > disc[p] && below[x] > 0 && below[x] < k ? 1 : 0;  // viz: up
            total += w;
            longest = Math.max(longest, far[p] + far[x] + w);
            far[p] = Math.max(far[p], far[x] + w);
        }
        return total - longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] dish = new int[k];
        for (int i = 0; i < k; i++) dish[i] = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(vitalLinks(n, dish, u, v));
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

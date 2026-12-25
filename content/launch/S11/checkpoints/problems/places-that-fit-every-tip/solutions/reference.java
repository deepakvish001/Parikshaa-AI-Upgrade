import java.io.*;
import java.util.*;

public class Main {
    // Lane j joins a[j] and b[j]; tip i says crossing v[i] is d[i] minutes away. Return {count, smallest}.
    static int[] fittingPlaces(int n, int[] a, int[] b, int[] v, int[] d) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        Arrays.fill(head, -1);
        for (int j = 0; j < a.length; j++) {
            to[edges] = b[j];
            next[edges] = head[a[j]];
            head[a[j]] = edges++;
            to[edges] = a[j];
            next[edges] = head[b[j]];
            head[b[j]] = edges++;
        }
        final int far = 1000000000;
        int[] top = new int[n + 1], second = new int[n + 1], low = new int[n + 1];
        Arrays.fill(top, -far);
        Arrays.fill(second, -far);
        Arrays.fill(low, far);
        for (int i = 0; i < v.length; i++) {
            top[v[i]] = Math.max(top[v[i]], -d[i]);
            low[v[i]] = Math.min(low[v[i]], -d[i]);
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int h = 0; h < size; h++) {
            int x = order[h];
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        int[] down = top.clone();
        for (int h = n - 1; h > 0; h--) {
            int x = order[h], p = parent[x], value = down[x] + 1;
            if (value > down[p]) {
                second[p] = down[p];
                down[p] = value;
            } else if (value > second[p]) second[p] = value;
            low[p] = Math.min(low[p], low[x] + 1);
        }
        int[] best = down.clone();
        for (int h = 1; h < n; h++) {
            int x = order[h], p = parent[x];
            int other = down[p] == down[x] + 1 ? second[p] : down[p];
            other += 1;  // viz: up
            if (other > best[x]) {
                second[x] = best[x];
                best[x] = other;
            } else if (other > second[x]) second[x] = other;
            down[x] = best[x];
            low[x] = Math.min(low[x], low[p] + 1);
        }
        int total = 0, first = 0;
        for (int x = 1; x <= n; x++)
            if (best[x] == 0 && low[x] == 0) {
                total++;
                if (first == 0) first = x;
            }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n - 1], b = new int[n - 1], v = new int[k], d = new int[k];
        for (int j = 0; j < n - 1; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        for (int i = 0; i < k; i++) {
            v[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        int[] answer = fittingPlaces(n, a, b, v, d);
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

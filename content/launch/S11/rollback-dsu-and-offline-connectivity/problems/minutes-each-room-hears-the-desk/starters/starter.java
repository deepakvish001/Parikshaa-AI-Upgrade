import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, total, base, history, times;
    static int top;
    static ArrayList<int[]>[] tree;

    static void place(int node, int low, int high, int first, int last, int[] tube) {
        if (first <= low && high <= last) {
            tree[node].add(tube);
            return;
        }
        int mid = (low + high) / 2;
        if (first <= mid) place(2 * node, low, mid, first, last, tube);
        if (last > mid) place(2 * node + 1, mid + 1, high, first, last, tube);
    }

    static void walk(int node, int low, int high) {
        int mark = top;
        for (int[] tube : tree[node]) {
            int u = tube[0], v = tube[1];
            while (parent[u] != u) u = parent[u];
            while (parent[v] != v) v = parent[v];
            if (u != v) {
                if (size[u] < size[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                parent[v] = u;
                size[u] += size[v];
                base[v] = total[u];
                history[top++] = v;
            }
        }
        if (low < high) {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid);
            walk(2 * node + 1, mid + 1, high);
        } else {
            int desk = 1;
            while (parent[desk] != desk) desk = parent[desk];
            total[desk] += times[low + 1] - times[low];  // viz: add
        }
        while (top > mark) {
            int child = history[--top];
            int root = parent[child];
            total[child] += total[root] - base[child];
            size[root] -= size[child];
            parent[child] = child;
        }
    }

    // tubes[i] = {u, v, l, r}. Return the totals of rooms 1..n.
    @SuppressWarnings("unchecked")
    static int[] deskMinutes(int n, int T, int[][] tubes) {
        // TODO: your code here
        return new int[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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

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
        int[] all = new int[2 * tubes.length + 2];
        all[1] = T;
        for (int i = 0; i < tubes.length; i++) {
            all[2 * i + 2] = tubes[i][2];
            all[2 * i + 3] = tubes[i][3];
        }
        Arrays.sort(all);
        int count = 1;
        for (int i = 1; i < all.length; i++)
            if (all[i] != all[count - 1]) all[count++] = all[i];
        times = Arrays.copyOf(all, count);
        int leaves = count - 1;
        tree = new ArrayList[4 * leaves];
        for (int i = 0; i < 4 * leaves; i++) tree[i] = new ArrayList<>();
        for (int[] t : tubes) {
            int first = Arrays.binarySearch(times, t[2]);
            int last = Arrays.binarySearch(times, t[3]) - 1;
            place(1, 0, leaves - 1, first, last, t);
        }
        parent = new int[n + 1];
        size = new int[n + 1];
        total = new int[n + 1];
        base = new int[n + 1];
        history = new int[n + 1];
        top = 0;
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        walk(1, 0, leaves - 1);
        return Arrays.copyOfRange(total, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), T = in.nextInt();
        int[][] tubes = new int[m][4];
        for (int[] t : tubes)
            for (int j = 0; j < 4; j++) t[j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : deskMinutes(n, T, tubes)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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

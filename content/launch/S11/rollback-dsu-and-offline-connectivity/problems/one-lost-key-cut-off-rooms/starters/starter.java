import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, safe, out, hChild, hSafe, hGood;
    static int top, good, rooms;
    static ArrayList<int[]>[] byKey;

    static void join(int u, int v) {
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u == v) return;
        if (size[u] < size[v]) {
            int t = u;
            u = v;
            v = t;
        }
        hChild[top] = v;
        hSafe[top] = safe[u];
        hGood[top++] = good;
        if (safe[u] != safe[v]) {
            good += safe[u] == 1 ? size[v] : size[u];  // viz: gain
            safe[u] = 1;
        }
        parent[v] = u;  // viz: join
        size[u] += size[v];
    }

    static void undo(int mark) {
        while (top > mark) {
            int child = hChild[--top];
            int root = parent[child];
            size[root] -= size[child];
            safe[root] = hSafe[top];
            parent[child] = child;
            good = hGood[top];
        }
    }

    static void addKeys(int first, int last) {
        for (int c = first; c <= last; c++)
            for (int[] d : byKey[c]) join(d[0], d[1]);
    }

    static void solve(int low, int high) {
        if (low == high) {
            out[low - 1] = rooms - good;  // viz: key
            return;
        }
        int mid = (low + high) / 2;
        int mark = top;
        addKeys(mid + 1, high);
        solve(low, mid);
        undo(mark);
        addKeys(low, mid);
        solve(mid + 1, high);
        undo(mark);
    }

    // doors[i] = {u, v, c}; stairs holds the rooms with a stairway. Return k numbers.
    @SuppressWarnings("unchecked")
    static int[] strandedRooms(int n, int k, int[][] doors, int[] stairs) {
        // TODO: your code here
        return new int[k];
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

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
        parent = new int[n + 1];
        size = new int[n + 1];
        safe = new int[n + 1];
        out = new int[k];
        hChild = new int[n + 1];
        hSafe = new int[n + 1];
        hGood = new int[n + 1];
        top = 0;
        rooms = n;
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        for (int room : stairs) safe[room] = 1;
        good = stairs.length;
        byKey = new ArrayList[k + 1];
        for (int c = 0; c <= k; c++) byKey[c] = new ArrayList<>();
        for (int[] d : doors) byKey[d[2]].add(d);
        addKeys(0, 0);
        solve(1, k);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), e = in.nextInt();
        int[] stairs = new int[e];
        for (int i = 0; i < e; i++) stairs[i] = in.nextInt();
        int[][] doors = new int[m][3];
        for (int[] d : doors) {
            d[0] = in.nextInt();
            d[1] = in.nextInt();
            d[2] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : strandedRooms(n, k, doors, stairs)) text.append(x).append(' ');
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

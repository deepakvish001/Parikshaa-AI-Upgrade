import java.io.*;
import java.util.*;

public class Main {
    static boolean acyclic(int n, int[] head, int[] next, int[] a, int[] b, int[] indeg, int skip) {
        int[] left = indeg.clone(), ready = new int[n];
        if (skip > 0) left[b[skip - 1]]--;
        int size = 0, done = 0;
        for (int v = 1; v <= n; v++)
            if (left[v] == 0) ready[size++] = v;
        while (size > 0) {
            int u = ready[--size];
            done++;  // viz: peel
            for (int e = head[u]; e >= 0; e = next[e])
                if (e != skip - 1 && --left[b[e]] == 0) ready[size++] = b[e];
        }
        return done == n;
    }

    static List<Integer> findLoop(int n, int[] head, int[] next, int[] b) {
        int[] color = new int[n + 1], parent = new int[n + 1], into = new int[n + 1];
        int[] at = head.clone(), stack = new int[n];
        List<Integer> loop = new ArrayList<>();
        for (int s = 1; s <= n; s++) {
            if (color[s] != 0) continue;
            color[s] = 1;
            int top = 0;
            stack[top++] = s;
            while (top > 0) {
                int u = stack[top - 1];
                int e = at[u];
                if (e < 0) {
                    color[u] = 2;
                    top--;
                    continue;
                }
                at[u] = next[e];
                int v = b[e];
                if (color[v] == 0) {
                    color[v] = 1;
                    parent[v] = u;
                    into[v] = e + 1;
                    stack[top++] = v;
                } else if (color[v] == 1) {
                    loop.add(e + 1);
                    for (; u != v; u = parent[u]) loop.add(into[u]);
                    return loop;
                }
            }
        }
        return loop;
    }

    // lane i goes from a[i - 1] to b[i - 1].
    static int laneToClose(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[m], indeg = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            indeg[b[i]]++;
        }
        List<Integer> loop = findLoop(n, head, next, b);
        if (loop.isEmpty()) return 0;
        Collections.sort(loop);
        for (int i : loop)
            if (acyclic(n, head, next, a, b, indeg, i)) return i;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(laneToClose(n, a, b));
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

import java.io.*;
import java.util.*;

public class Main {
    // routes[e] = {u, v}. Return a string of 'R' and 'W', one letter for each route.
    static String paintFlags(int n, int[][] routes) {
        int m = routes.length, total = m;
        int[] degree = new int[n + 1];
        for (int[] r : routes) {
            degree[r[0]]++;
            degree[r[1]]++;
        }
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int[] to = new int[2 * (m + n)], id = new int[2 * (m + n)], next = new int[2 * (m + n)];
        int half = 0;
        for (int e = 0; e < m; e++) {
            for (int side = 0; side < 2; side++) {
                int a = routes[e][side], b = routes[e][1 - side];
                to[half] = b;
                id[half] = e;
                next[half] = head[a];
                head[a] = half++;
            }
        }
        for (int v = 1; v <= n; v++) {
            if (degree[v] % 2 == 0) continue;
            to[half] = v;
            id[half] = total;
            next[half] = head[0];
            head[0] = half++;
            to[half] = 0;
            id[half] = total;
            next[half] = head[v];
            head[v] = half++;
            total++;
        }
        List<Integer> order = new ArrayList<>();
        order.add(0);
        for (int v = 1; v <= n; v++)
            if (degree[v] >= 4) order.add(v);
        for (int v = 1; v <= n; v++) order.add(v);
        boolean[] used = new boolean[total];
        char[] colour = new char[m];
        int[] at = new int[total + 1], by = new int[total + 1], tour = new int[total];
        for (int start : order) {
            int top = 0, len = 0;
            at[0] = start;
            by[0] = -1;
            while (top >= 0) {
                int v = at[top];
                while (head[v] >= 0 && used[id[head[v]]]) head[v] = next[head[v]];
                if (head[v] >= 0) {
                    int h = head[v];
                    used[id[h]] = true;
                    at[++top] = to[h];
                    by[top] = id[h];
                } else {
                    if (by[top] >= 0) tour[len++] = by[top];
                    top--;
                }
            }
            for (int i = 0; i < len; i++)
                if (tour[i] < m) colour[tour[i]] = "RW".charAt(i % 2);  // viz: paint
        }
        return new String(colour);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] routes = new int[m][2];
        for (int[] r : routes) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        System.out.println(paintFlags(n, routes));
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

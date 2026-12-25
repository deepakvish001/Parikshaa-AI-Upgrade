import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v}. Return the stopping camp for start 1, 2, ..., n.
    static int[] stopCamps(int n, int[][] paths) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] p : paths) {
            to[m] = p[1];
            next[m] = head[p[0]];
            head[p[0]] = m++;
            to[m] = p[0];
            next[m] = head[p[1]];
            head[p[1]] = m++;
        }
        int[] parent = new int[n + 1], order = new int[n], below = new int[n + 1];
        order[0] = 1;
        int got = 1;
        for (int i = 0; i < n; i++) {
            int x = order[i];
            below[x] = 1;
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[got++] = to[e];
                }
        }
        for (int i = n - 1; i > 0; i--) below[parent[order[i]]] += below[order[i]];
        int[] first = new int[n + 1], second = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            int a = 0, b = 0, aSize = 0, bSize = 0;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                int s = parent[y] == x ? below[y] : n - below[x];
                if (s > aSize || (s == aSize && y < a)) {
                    b = a;
                    bSize = aSize;
                    a = y;
                    aSize = s;
                } else if (s > bSize || (s == bSize && y < b)) {
                    b = y;
                    bSize = s;
                }
            }
            first[x] = a;
            second[x] = b;
        }
        int[] known = new int[2 * n + 2], trail = new int[2 * n + 2], answer = new int[n];
        for (int start = 1; start <= n; start++) {
            int state = 2 * start, len = 0;
            while (known[state] == 0) {
                int x = state >> 1;
                int y = (state & 1) == 1 ? second[x] : first[x];  // viz: walk
                trail[len++] = state;
                if (y == 0) {
                    known[state] = x;
                    break;
                }
                state = 2 * y + (first[y] == x ? 1 : 0);
            }
            for (int i = 0; i < len; i++) known[trail[i]] = known[state];
            answer[start - 1] = known[2 * start];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] paths = new int[n - 1][2];
        for (int[] p : paths) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : stopCamps(n, paths)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

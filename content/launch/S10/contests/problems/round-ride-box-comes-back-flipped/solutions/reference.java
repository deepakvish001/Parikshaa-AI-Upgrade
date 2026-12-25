import java.io.*;
import java.util.*;

public class Main {
    // lanes[i] = {u, v, r}. Return a string of n characters, '0' or '1'.
    static String flipJunctions(int n, int[][] lanes) {
        int m = lanes.length;
        int[] head = new int[n + 1], nxt = new int[m], num = new int[n + 1], low = new int[n + 1];
        int[] comp = new int[n + 1], mark = new int[n + 1], stack = new int[n], call = new int[n];
        Arrays.fill(head, -1);
        for (int e = 0; e < m; e++) {
            nxt[e] = head[lanes[e][0]];
            head[lanes[e][0]] = e;
        }
        int timer = 0, groups = 0, top = 0, depth = 0;
        for (int start = 1; start <= n; start++) {
            if (num[start] != 0) continue;
            num[start] = low[start] = ++timer;
            stack[top++] = start;
            call[depth++] = start;
            while (depth > 0) {
                int at = call[depth - 1];
                int e = head[at];
                if (e != -1) {
                    head[at] = nxt[e];
                    int to = lanes[e][1];
                    if (num[to] == 0) {
                        num[to] = low[to] = ++timer;
                        mark[to] = mark[at] ^ lanes[e][2];
                        stack[top++] = to;
                        call[depth++] = to;
                    } else if (comp[to] == 0) {
                        low[at] = Math.min(low[at], num[to]);
                    }
                } else {
                    depth--;  // viz: done
                    if (depth > 0) low[call[depth - 1]] = Math.min(low[call[depth - 1]], low[at]);
                    if (low[at] == num[at]) {
                        groups++;
                        while (true) {
                            int x = stack[--top];
                            comp[x] = groups;
                            if (x == at) break;
                        }
                    }
                }
            }
        }
        boolean[] flips = new boolean[groups + 1];
        for (int[] lane : lanes) {
            int u = lane[0], v = lane[1], r = lane[2];
            if (comp[u] == comp[v] && (mark[u] ^ r) != mark[v]) flips[comp[u]] = true;
        }
        char[] answer = new char[n];
        for (int x = 1; x <= n; x++) answer[x - 1] = flips[comp[x]] ? '1' : '0';
        return new String(answer);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) lanes[i][j] = in.nextInt();
        System.out.println(flipJunctions(n, lanes));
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] darkRooms(int n, int[] generators, int[][] lines) {
        int total = 2 * (generators.length + lines.length);
        int[] head = new int[n + 1], next = new int[total], to = new int[total];
        Arrays.fill(head, -1);
        int count = 0;
        for (int i = 0; i < generators.length + lines.length; i++) {
            int a = i < generators.length ? 0 : lines[i - generators.length][0];
            int b = i < generators.length ? generators[i] : lines[i - generators.length][1];
            to[count] = b;
            next[count] = head[a];
            head[a] = count++;
            to[count] = a;
            next[count] = head[b];
            head[b] = count++;
        }
        int[] entry = new int[n + 1], low = new int[n + 1], size = new int[n + 1], lost = new int[n + 1], stack = new int[n + 1];
        Arrays.fill(size, 1);
        entry[0] = low[0] = 1;
        int clock = 1, top = 0;
        while (top >= 0) {
            int u = stack[top];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = next[head[u]];
                if (entry[v] == 0) {
                    entry[v] = low[v] = ++clock;
                    stack[++top] = v;
                } else if (entry[v] < low[u]) {
                    low[u] = entry[v];
                }
            } else {
                top--;
                if (top < 0) break;
                int p = stack[top];
                low[p] = Math.min(low[p], low[u]);
                size[p] += size[u];
                if (low[u] >= entry[p]) lost[p] += size[u];  // viz: child
            }
        }
        return Arrays.copyOfRange(lost, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] generators = new int[k];
        for (int i = 0; i < k; i++) generators[i] = in.nextInt();
        int[][] lines = new int[m][2];
        for (int i = 0; i < m; i++) {
            lines[i][0] = in.nextInt();
            lines[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : darkRooms(n, generators, lines)) out.append(x).append(' ');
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

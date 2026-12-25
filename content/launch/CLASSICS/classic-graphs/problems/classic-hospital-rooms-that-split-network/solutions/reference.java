import java.io.*;
import java.util.*;

public class Main {
    // corridor i joins a[i] and b[i]. Return the critical rooms in increasing order.
    static int[] criticalRooms(int n, int[] a, int[] b) {
        int[] head = new int[n + 1];
        int[] next = new int[2 * a.length];
        int[] to = new int[2 * a.length];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < a.length; i++) {
            to[edges] = b[i];
            next[edges] = head[a[i]];
            head[a[i]] = edges++;
            to[edges] = a[i];
            next[edges] = head[b[i]];
            head[b[i]] = edges++;
        }
        int[] num = new int[n + 1];
        int[] low = new int[n + 1];
        int[] stack = new int[n + 1];
        boolean[] critical = new boolean[n + 1];
        int top = 0, clock = 1, rootChildren = 0;
        num[1] = low[1] = 1;
        stack[top++] = 1;
        while (top > 0) {
            int u = stack[top - 1];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = next[head[u]];
                if (num[v] == 0) {
                    num[v] = low[v] = ++clock;
                    stack[top++] = v;  // viz: enter
                } else if (top < 2 || v != stack[top - 2]) {
                    low[u] = Math.min(low[u], num[v]);
                }
            } else {
                top--;
                if (top > 0) {
                    int p = stack[top - 1];
                    low[p] = Math.min(low[p], low[u]);  // viz: leave
                    if (p == 1) rootChildren++;
                    else if (low[u] >= num[p]) critical[p] = true;
                }
            }
        }
        critical[1] = rootChildren >= 2;
        int total = 0;
        for (int u = 1; u <= n; u++) if (critical[u]) total++;
        int[] answer = new int[total];
        int place = 0;
        for (int u = 1; u <= n; u++) if (critical[u]) answer[place++] = u;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] answer = criticalRooms(n, a, b);
        StringBuilder out = new StringBuilder();
        out.append(answer.length);
        for (int room : answer) out.append(' ').append(room);
        System.out.println(out);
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

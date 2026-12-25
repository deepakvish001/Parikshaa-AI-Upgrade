import java.io.*;
import java.util.*;

public class Main {
    // edges[i] = {a, b} is a rope. Return the answers for knots 1..n.
    static int[] extraRope(int n, int[][] edges) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int used = 0;
        for (int[] e : edges) {
            to[used] = e[1];
            next[used] = head[e[0]];
            head[e[0]] = used++;
            to[used] = e[0];
            next[used] = head[e[1]];
            head[e[1]] = used++;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int v = order[i];
            for (int k = head[v]; k >= 0; k = next[k])
                if (to[k] != parent[v]) {
                    parent[to[k]] = v;
                    order[size++] = to[k];
                }
        }
        int[] value = new int[n + 1], want = new int[n + 1];
        for (int i = n - 1; i > 0; i--) {
            int v = order[i];
            value[parent[v]] ^= value[v] + 1;  // viz: up
        }
        for (int i = 1; i < n; i++) {
            int v = order[i], p = parent[v];
            if (want[p] < 0) want[v] = -1;
            else want[v] = (want[p] ^ value[p] ^ (value[v] + 1)) - 1;  // viz: down
        }
        int[] answer = new int[n];
        for (int v = 1; v <= n; v++) {
            int length = want[v] >= 0 ? value[v] ^ want[v] : 0;
            answer[v - 1] = length > 0 ? length : -1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : extraRope(n, edges)) out.append(x).append(' ');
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

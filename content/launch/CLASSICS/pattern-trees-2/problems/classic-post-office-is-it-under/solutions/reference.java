import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the parent of office i, for i = 2..n. Question k asks about (u[k], v[k]).
    static boolean[] officeInside(int n, int[] parent, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            next[i] = head[parent[i]];
            head[parent[i]] = i;
        }
        int[] enter = new int[n + 1], leave = new int[n + 1], stack = new int[2 * n + 1];
        int top = 0, clock = 0;
        stack[top++] = 1;
        while (top > 0) {
            int x = stack[--top];
            if (x > 0) {
                enter[x] = ++clock;  // viz: enter
                stack[top++] = -x;
                for (int c = head[x]; c != 0; c = next[c]) stack[top++] = c;
            } else {
                leave[-x] = clock;
            }
        }
        boolean[] answers = new boolean[u.length];
        for (int k = 0; k < u.length; k++) {
            answers[k] = enter[u[k]] <= enter[v[k]] && enter[v[k]] <= leave[u[k]];  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] u = new int[q], v = new int[q];
        for (int k = 0; k < q; k++) {
            u[k] = in.nextInt();
            v[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (boolean a : officeInside(n, parent, u, v)) out.append(a ? "YES\n" : "NO\n");
        System.out.print(out);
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

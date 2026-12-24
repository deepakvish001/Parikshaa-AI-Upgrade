import java.io.*;
import java.util.*;

public class Main {
    static int[][] child;
    static int[] cnt;
    static int used;

    static void change(int x, int delta) {
        int node = 0;
        for (int bit = 19; bit >= 0; bit--) {
            int side = x >> bit & 1;
            if (child[node][side] == 0) child[node][side] = used++;
            node = child[node][side];
            cnt[node] += delta;
        }
    }

    static int query(int x) {
        int node = 0, result = 0;
        for (int bit = 19; bit >= 0; bit--) {
            int side = x >> bit & 1;
            int want = child[node][1 - side];
            if (want != 0 && cnt[want] > 0) { node = want; result |= 1 << bit; }
            else node = child[node][side];
        }
        return result;
    }

    // parent[i], mask[i] are for towers 2..n. Return the answers for towers 2..n.
    static int[] bestStretch(int n, int L, int[] parent, int[] mask) {
        int[] first = new int[n + 1], nxt = new int[n + 1], value = new int[n + 1];
        for (int i = n; i >= 2; i--) { nxt[i] = first[parent[i]]; first[parent[i]] = i; }
        for (int i = 2; i <= n; i++) value[i] = value[parent[i]] ^ mask[i];
        child = new int[n * 21 + 2][2];
        cnt = new int[n * 21 + 2];
        used = 1;
        int[] answer = new int[n - 1], path = new int[n], todo = new int[2 * n + 2];
        int size = 0, top = 0;
        todo[top++] = 1;
        while (top > 0) {
            int code = todo[--top];
            boolean leaving = code < 0;
            int v = Math.abs(code);
            int d = leaving ? size - 1 : size;
            int old = d - L - 1;
            if (leaving) {
                size--;
                if (d > 0) change(value[path[d - 1]], -1);
                if (old >= 0) change(value[path[old]], 1);
                continue;
            }
            if (d > 0) change(value[path[d - 1]], 1);
            if (old >= 0) change(value[path[old]], -1);
            if (d > 0) answer[v - 2] = query(value[v]);  // viz: ask
            path[size++] = v;
            todo[top++] = -v;
            for (int c = first[v]; c != 0; c = nxt[c]) todo[top++] = c;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] parent = new int[n + 1], mask = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            mask[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : bestStretch(n, L, parent, mask)) out.append(x).append(' ');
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

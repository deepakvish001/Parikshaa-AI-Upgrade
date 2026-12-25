import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, sign;
    static long[] offset;

    static int find(int v) {
        int root = v, size = 0;
        while (parent[root] != root) {
            root = parent[root];
            size++;
        }
        int[] path = new int[size];
        for (int i = 0; i < size; i++) {
            path[i] = v;
            v = parent[v];
        }
        for (int i = size - 1; i >= 0; i--) {
            int u = path[i], p = parent[u];
            if (p == root) continue;
            offset[u] += sign[u] * offset[p];
            sign[u] *= sign[p];
            parent[u] = root;
        }
        return root;
    }

    // kind[i] is '+' or '?', s[i] is 0 for a question. Return the answers to the questions.
    static List<Long> pairWeights(int n, char[] kind, int[] a, int[] b, long[] s) {
        parent = new int[n + 1];
        sign = new int[n + 1];
        offset = new long[n + 1];
        long[] value = new long[n + 1];
        boolean[] known = new boolean[n + 1];
        for (int v = 0; v <= n; v++) {
            parent[v] = v;
            sign[v] = 1;
        }
        List<Long> answers = new ArrayList<>();
        for (int i = 0; i < kind.length; i++) {
            int ra = find(a[i]), rb = find(b[i]);  // viz: event
            int sa = sign[a[i]], sb = sign[b[i]];
            long da = offset[a[i]], db = offset[b[i]];
            if (kind[i] == '?') {
                if (ra == rb && sa != sb) answers.add(da + db);
                else if (known[ra] && known[rb]) answers.add(sa * value[ra] + da + sb * value[rb] + db);
                else answers.add(-1L);
            } else if (ra != rb) {
                parent[rb] = ra;
                sign[rb] = -sa * sb;
                offset[rb] = sb * (s[i] - da - db);
                if (!known[ra] && known[rb]) {
                    known[ra] = true;
                    value[ra] = (value[rb] - offset[rb]) * sign[rb];
                }
            } else if (sa == sb) {
                known[ra] = true;
                value[ra] = sa * (s[i] - da - db) / 2;
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        char[] kind = new char[q];
        int[] a = new int[q];
        int[] b = new int[q];
        long[] s = new long[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next().charAt(0);
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            if (kind[i] == '+') s[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long x : pairWeights(n, kind, a, b, s)) out.append(x).append('\n');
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

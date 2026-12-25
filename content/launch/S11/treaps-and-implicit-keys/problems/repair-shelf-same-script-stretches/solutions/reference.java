import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 200005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN];
    static long[] W = new long[MAXN], T = new long[MAXN], M = new long[MAXN], C = new long[MAXN];
    static int used = 0, first, second;
    static Random rng = new Random(20262);

    static int node(long width, long script) {
        int u = ++used;
        P[u] = rng.nextInt(1 << 30);
        W[u] = width;
        T[u] = width;
        M[u] = width;
        C[u] = script;
        S[u] = 1;
        return u;
    }

    static void pull(int t) {
        int a = L[t], b = R[t];
        T[t] = T[a] + T[b] + W[t];
        S[t] = S[a] + S[b] + 1;
        M[t] = Math.max(W[t], Math.max(M[a], M[b]));
    }

    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (P[a] < P[b]) {
            R[a] = join(R[a], b);
            pull(a);
            return a;
        }
        L[b] = join(a, L[b]);
        pull(b);
        return b;
    }

    static void split(int t, long k) {
        if (t == 0) { first = 0; second = 0; return; }
        long before = T[L[t]];
        if (k <= before) {
            split(L[t], k);
            L[t] = second;
            pull(t);
            second = t;
        } else if (k >= before + W[t]) {
            split(R[t], k - before - W[t]);
            R[t] = first;
            pull(t);
            first = t;
        } else {
            int u = node(W[t] - (k - before), C[t]);
            W[t] = k - before;
            int rest = join(u, R[t]);
            R[t] = 0;
            pull(t);
            first = t;
            second = rest;
        }
    }

    static int glue(int a, int b) {
        if (a == 0 || b == 0) return join(a, b);
        int last = a, head = b;
        while (R[last] != 0) last = R[last];
        while (L[head] != 0) head = L[head];
        if (C[last] != C[head]) return join(a, b);
        long add = W[head], total = W[last] + add;
        split(b, add);
        b = second;
        for (int t = a; t != 0; t = R[t]) {
            T[t] += add;
            M[t] = Math.max(M[t], total);
        }
        W[last] = total;
        return join(a, b);
    }

    static ArrayList<Long> scriptStretches(long[][] ops) {
        int root = 0;
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            if (op[0] == 1) {
                split(root, op[1]);
                int a = first, b = second;
                root = glue(glue(a, node(op[2], op[3])), b);
            } else {
                split(root, op[1] - 1);
                int a = first;
                split(second, op[2] - op[1] + 1);
                root = glue(a, second);
            }
            answers.add(M[root]);
            answers.add((long) S[root]);  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] arity = {0, 3, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = scriptStretches(ops);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i += 2) sb.append(res.get(i)).append(' ').append(res.get(i + 1)).append('\n');
        System.out.print(sb);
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

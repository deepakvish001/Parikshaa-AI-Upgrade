import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 100005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN], U = new int[MAXN], path = new int[MAXN];
    static boolean[] F = new boolean[MAXN];
    static int top;

    static void pull(int t) {
        int a = L[t], b = R[t];
        S[t] = S[a] + S[b] + 1;
        U[a] = t;
        U[b] = t;
    }

    static void flip(int t) {
        int keep = L[t];
        L[t] = R[t];
        R[t] = keep;
        F[t] = !F[t];
    }

    static void push(int t) {
        if (F[t]) {
            flip(L[t]);
            flip(R[t]);
            F[t] = false;
        }
    }

    static int locate(int x) {
        int len = 0;
        for (int t = x; t != 0; t = U[t]) path[len++] = t;
        top = path[len - 1];
        while (len > 0) push(path[--len]);
        int place = S[L[x]] + 1;
        for (int t = x; U[t] != 0; t = U[t])
            if (R[U[t]] == t) place += S[L[U[t]]] + 1;
        return place;
    }

    static int first, second;

    static void split(int t, int k) {
        if (t == 0) { first = 0; second = 0; return; }
        push(t);
        int s = S[L[t]];
        if (k <= s) {
            split(L[t], k);
            L[t] = second;
            pull(t);
            second = t;
        } else {
            split(R[t], k - s - 1);
            R[t] = first;
            pull(t);
            first = t;
        }
    }

    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (P[a] < P[b]) {
            push(a);
            R[a] = join(R[a], b);
            pull(a);
            return a;
        }
        push(b);
        L[b] = join(a, L[b]);
        pull(b);
        return b;
    }

    static int build(int n) {
        Random rng = new Random(20261);
        int[] st = new int[n + 1];
        int top = 0;
        for (int i = 1; i <= n; i++) {
            P[i] = rng.nextInt(1 << 30);
            int last = 0;
            while (top > 0 && P[st[top - 1]] > P[i]) {
                last = st[--top];
                pull(last);
            }
            L[i] = last;
            if (top > 0) R[st[top - 1]] = i;
            st[top++] = i;
        }
        for (int j = top - 1; j >= 0; j--) pull(st[j]);
        return top == 0 ? 0 : st[0];
    }

    static ArrayList<Long> bundlePlaces(int n, long[][] ops) {
        build(n);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            int kind = (int) op[0], x = (int) op[1];
            int place = locate(x);
            int root = top;
            if (kind == 1) {
                if (place > 1) {
                    split(root, place - 1);
                    U[first] = 0;
                    U[second] = 0;
                }
            } else if (kind == 2) {
                locate((int) op[2]);
                int other = top;
                if (other != root) {
                    if (op[3] != 0) flip(root);
                    int joined = join(other, root);
                    U[joined] = 0;
                }
            } else if (kind == 3) {
                answers.add((long) place);  // viz: answer
            } else {
                int next = locate((int) op[2]);
                answers.add((long) (top == root ? Math.abs(place - next) - 1 : -1));
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] arity = {0, 1, 3, 1, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = bundlePlaces(n, ops);
        StringBuilder sb = new StringBuilder();
        for (long v : res) sb.append(v).append('\n');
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

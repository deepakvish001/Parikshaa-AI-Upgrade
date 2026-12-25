import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 100005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN], V = new int[MAXN], Mn = new int[MAXN], D = new int[MAXN];
    static long[] Sm = new long[MAXN];

    static void pull(int t) {
        int a = L[t], b = R[t];
        S[t] = S[a] + S[b] + 1;
        Mn[t] = Math.min(V[t], Math.min(Mn[a], Mn[b]));
        Sm[t] = Sm[a] + Sm[b] + V[t];
    }

    static void hit(int t, int d) {
        if (t == 0) return;
        V[t] -= d;
        Mn[t] -= d;
        Sm[t] -= (long) d * S[t];
        D[t] += d;
    }

    static void push(int t) {
        if (D[t] != 0) {
            hit(L[t], D[t]);
            hit(R[t], D[t]);
            D[t] = 0;
        }
    }

    static int prune(int t) {
        if (t == 0 || Mn[t] > 0) return t;
        push(t);
        L[t] = prune(L[t]);
        R[t] = prune(R[t]);
        if (V[t] <= 0) return join(L[t], R[t]);
        pull(t);
        return t;
    }

    static int head, mid, tail;

    static void cut(int root, long l, long r) {
        int size = S[root];
        int low = (int) Math.min(l - 1, size);
        split(root, low);
        head = first;
        split(second, (int) Math.min(r, size) - low);
        mid = first;
        tail = second;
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

    static ArrayList<Long> dampDamage(int[] a, long[][] ops) {
        int n = a.length;
        for (int i = 0; i < n; i++) V[i + 1] = a[i];
        Mn[0] = 1000000000;
        int root = build(n);
        int used = n;
        Random rng = new Random(77);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            int kind = (int) op[0];
            if (kind == 1) {
                cut(root, op[1], op[2]);
                int before = S[mid];
                hit(mid, (int) op[3]);
                mid = prune(mid);
                answers.add((long) (before - S[mid]));  // viz: answer
                root = join(join(head, mid), tail);
            } else if (kind == 2) {
                cut(root, op[1], op[2]);
                int rest = join(head, tail);
                split(rest, (int) Math.min(op[3], S[rest]));
                int x = first, y = second;
                root = join(join(x, mid), y);
            } else if (kind == 3) {
                used++;
                V[used] = Mn[used] = (int) op[2];
                Sm[used] = op[2];
                S[used] = 1;
                P[used] = rng.nextInt(1 << 30);
                split(root, (int) Math.min(op[1], S[root]));
                int x = first, y = second;
                root = join(join(x, used), y);
            } else {
                cut(root, op[1], op[2]);
                answers.add(Sm[mid]);
                root = join(join(head, mid), tail);
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] arity = {0, 3, 3, 2, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = dampDamage(a, ops);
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

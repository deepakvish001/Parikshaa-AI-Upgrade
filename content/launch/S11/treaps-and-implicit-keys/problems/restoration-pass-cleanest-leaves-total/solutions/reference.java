import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 100005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN], V = new int[MAXN], D = new int[MAXN], moved = new int[MAXN];
    static long[] Sm = new long[MAXN];
    static int count;

    static void pull(int t) {
        int a = L[t], b = R[t];
        S[t] = S[a] + S[b] + 1;
        Sm[t] = Sm[a] + Sm[b] + V[t];
    }

    static void hit(int t, int d) {
        if (t == 0) return;
        V[t] -= d;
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

    static void cutBelow(int t, int x) {
        if (t == 0) { first = 0; second = 0; return; }
        push(t);
        if (V[t] < x) {
            cutBelow(R[t], x);
            R[t] = first;
            pull(t);
            first = t;
        } else {
            cutBelow(L[t], x);
            L[t] = second;
            pull(t);
            second = t;
        }
    }

    static void gather(int t) {
        if (t == 0) return;
        push(t);
        gather(L[t]);
        moved[count++] = t;
        gather(R[t]);
    }

    static int put(int root, int u) {
        L[u] = 0;
        R[u] = 0;
        pull(u);
        cutBelow(root, V[u]);
        int a = first, b = second;
        return join(join(a, u), b);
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

    static ArrayList<Long> restoreLeaves(int[] a, long[][] ops) {
        int n = a.length;
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        for (int i = 0; i < n; i++) V[i + 1] = sorted[i];
        int root = build(n);
        int used = n;
        Random rng = new Random(77);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            int kind = (int) op[0], x = (int) op[1];
            if (kind == 1) {
                cutBelow(root, x);
                int low = first;
                cutBelow(second, 2 * x);
                int b1 = first, b2 = second;
                hit(b1, x);
                hit(b2, x);
                count = 0;
                gather(b1);
                for (int i = 0; i < count; i++) low = put(low, moved[i]);
                root = join(low, b2);
            } else if (kind == 2) {
                used++;
                V[used] = x;
                P[used] = rng.nextInt(1 << 30);
                root = put(root, used);
            } else {
                int t = root;
                long total = 0;
                while (x > 0) {
                    push(t);
                    int left = L[t];
                    if (x <= S[left]) {
                        t = left;
                    } else {
                        total += Sm[left] + V[t];
                        x -= S[left] + 1;
                        t = R[t];
                    }
                }
                answers.add(total);  // viz: answer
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
        int[] arity = {0, 1, 1, 1};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = restoreLeaves(a, ops);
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

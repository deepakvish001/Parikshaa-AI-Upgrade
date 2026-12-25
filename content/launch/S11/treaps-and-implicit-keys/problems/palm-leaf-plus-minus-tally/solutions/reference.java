import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 100005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN], V = new int[MAXN];
    static long[] A = new long[MAXN];
    static boolean[] F = new boolean[MAXN];

    static void pull(int t) {
        int a = L[t], b = R[t], s = S[a];
        long m = V[t] - A[b];
        A[t] = A[a] + (s % 2 == 1 ? -m : m);
        S[t] = s + S[b] + 1;
    }

    static void flip(int t) {
        int keep = L[t];
        L[t] = R[t];
        R[t] = keep;
        F[t] = !F[t];
        if (S[t] % 2 == 0) A[t] = -A[t];
    }

    static void push(int t) {
        if (F[t]) {
            flip(L[t]);
            flip(R[t]);
            F[t] = false;
        }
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

    static ArrayList<Long> alternatingReadings(int[] a, long[][] ops) {
        int n = a.length;
        for (int i = 0; i < n; i++) V[i + 1] = a[i];
        int root = build(n);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            int kind = (int) op[0], l = (int) op[1], r = (int) op[2];
            split(root, l - 1);
            int head = first;
            split(second, r - l + 1);
            int mid = first, tail = second;
            if (kind == 1) {
                split(join(head, tail), (int) op[3]);
                int x = first, y = second;
                root = join(join(x, mid), y);
                continue;
            }
            if (kind == 2) flip(mid);
            else answers.add(A[mid]);  // viz: answer
            root = join(join(head, mid), tail);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] arity = {0, 3, 2, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = alternatingReadings(a, ops);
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

import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 100005;
    static int[] L = new int[MAXN], R = new int[MAXN], S = new int[MAXN], P = new int[MAXN], V = new int[MAXN];
    static int[] Sum = new int[MAXN], Lo = new int[MAXN], Hi = new int[MAXN], Lo2 = new int[MAXN], Hi2 = new int[MAXN];
    static boolean[] Fr = new boolean[MAXN], Fi = new boolean[MAXN];

    static void pull(int t) {
        int a = L[t], b = R[t], v = V[t];
        S[t] = S[a] + S[b] + 1;
        Sum[t] = Sum[a] + v + Sum[b];
        int x = Sum[a] + v, y = Sum[b] + v;
        Lo[t] = Math.min(Lo[a], x + Lo[b]);
        Hi[t] = Math.max(Hi[a], x + Hi[b]);
        Lo2[t] = Math.min(Lo2[b], y + Lo2[a]);
        Hi2[t] = Math.max(Hi2[b], y + Hi2[a]);
    }

    static void apply(int t, boolean rev, boolean inv) {
        if (t == 0) return;
        if (rev) {
            int k = L[t]; L[t] = R[t]; R[t] = k;
            k = Lo[t]; Lo[t] = Lo2[t]; Lo2[t] = k;
            k = Hi[t]; Hi[t] = Hi2[t]; Hi2[t] = k;
            Fr[t] = !Fr[t];
        }
        if (inv) {
            V[t] = -V[t];
            Sum[t] = -Sum[t];
            int k = Lo[t]; Lo[t] = -Hi[t]; Hi[t] = -k;
            k = Lo2[t]; Lo2[t] = -Hi2[t]; Hi2[t] = -k;
            Fi[t] = !Fi[t];
        }
    }

    static void push(int t) {
        if (Fr[t] || Fi[t]) {
            apply(L[t], Fr[t], Fi[t]);
            apply(R[t], Fr[t], Fi[t]);
            Fr[t] = false;
            Fi[t] = false;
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

    static ArrayList<Long> pairingRepairs(String a, long[][] ops) {
        int n = a.length();
        for (int i = 0; i < n; i++) V[i + 1] = a.charAt(i) == '(' ? 1 : -1;
        int root = build(n);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            int kind = (int) op[0], l = (int) op[1], r = (int) op[2];
            split(root, l - 1);
            int head = first;
            split(second, r - l + 1);
            int mid = first, tail = second;
            if (kind == 2) {
                split(join(head, tail), (int) op[3]);
                int x = first, y = second;
                root = join(join(x, mid), y);
                continue;
            }
            if (kind == 1) apply(mid, true, true);
            else if (kind == 3) apply(mid, false, true);
            else if (S[mid] % 2 == 1) answers.add(-1L);
            else {
                int closing = -Lo[mid], opening = Sum[mid] + closing;
                answers.add((long) ((closing + 1) / 2 + (opening + 1) / 2));  // viz: answer
            }
            root = join(join(head, mid), tail);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String a = in.next();
        int[] arity = {0, 2, 3, 2, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = pairingRepairs(a, ops);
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

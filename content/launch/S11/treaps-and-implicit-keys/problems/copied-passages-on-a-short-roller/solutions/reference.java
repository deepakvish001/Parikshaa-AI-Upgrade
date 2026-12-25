import java.io.*;
import java.util.*;

public class Main {
    static final int MAXN = 6000000;
    static int[] L = new int[MAXN], R = new int[MAXN];
    static long[] S = new long[MAXN], Sm = new long[MAXN];
    static byte[] V = new byte[MAXN];
    static int used = 0, first, second;
    static SplittableRandom rng = new SplittableRandom(20263);

    static int node(int left, int right, int value) {
        int u = ++used;
        L[u] = left;
        R[u] = right;
        V[u] = (byte) value;
        S[u] = S[left] + S[right] + 1;
        Sm[u] = Sm[left] + Sm[right] + value;
        return u;
    }

    static void split(int t, long k) {
        if (k <= 0) { first = 0; second = t; return; }
        if (k >= S[t]) { first = t; second = 0; return; }
        if (k <= S[L[t]]) {
            split(L[t], k);
            second = node(second, R[t], V[t]);
        } else {
            split(R[t], k - S[L[t]] - 1);
            first = node(L[t], first, V[t]);
        }
    }

    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (rng.nextLong(S[a] + S[b]) < S[a]) return node(L[a], join(R[a], b), V[a]);
        return node(join(a, L[b]), R[b], V[b]);
    }

    static int build(int[] values, int low, int high) {
        if (low >= high) return 0;
        int mid = (low + high) / 2;
        int left = build(values, low, mid);
        int right = build(values, mid + 1, high);
        return node(left, right, values[mid]);
    }

    static long total(int t, long l, long r) {
        if (t == 0 || r < 1 || l > S[t]) return 0;
        if (l <= 1 && r >= S[t]) return Sm[t];
        long here = S[L[t]] + 1;
        long own = (l <= here && here <= r) ? V[t] : 0;
        return total(L[t], l, r) + own + total(R[t], l - here, r - here);
    }

    static ArrayList<Long> wrappedScroll(int[] a, long cap, long[][] ops) {
        int root = build(a, 0, a.length);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            long l = op[1], r = op[2];
            if (op[0] == 1) {
                split(root, op[3]);
                int before = first, after = second;
                split(root, r);
                split(first, l - 1);
                int piece = second;
                root = join(join(before, piece), after);
                if (S[root] > cap) {
                    split(root, S[root] - cap);
                    root = second;
                }
            } else {
                answers.add(total(root, l, r));  // viz: answer
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long cap = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] arity = {0, 3, 2};
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextInt();
            for (int j = 1; j <= arity[(int) op[0]]; j++) op[j] = in.nextLong();
        }
        ArrayList<Long> res = wrappedScroll(a, cap, ops);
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

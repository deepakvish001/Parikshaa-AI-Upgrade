import java.io.*;
import java.util.*;

public class Main {
    static final int CAP = 400000;
    static int[] L = new int[CAP], R = new int[CAP], P = new int[CAP], start = new int[CAP], len = new int[CAP];
    static int[] total = new int[CAP], turned = new int[CAP], lazy = new int[CAP], pri = new int[CAP];
    static int cnt = 0, splitLeft, splitRight;
    static Random rng = new Random(12345);

    static int make(int s, int c) {
        int t = ++cnt;
        pri[t] = rng.nextInt();
        start[t] = s;
        len[t] = total[t] = c;
        return t;
    }

    static void pull(int t) {
        total[t] = total[L[t]] + total[R[t]] + len[t];
        P[L[t]] = t;
        P[R[t]] = t;
    }

    static void push(int t) {
        if (lazy[t] != 0) {
            int a = L[t], b = R[t];
            L[t] = b;
            R[t] = a;
            turned[t] ^= 1;
            lazy[a] ^= 1;
            lazy[b] ^= 1;
            lazy[t] = 0;
        }
    }

    static int join(int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        if (pri[a] < pri[b]) {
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

    static void split(int t, int k) {
        if (t == 0) {
            splitLeft = 0;
            splitRight = 0;
            return;
        }
        push(t);
        int before = total[L[t]];
        if (k <= before) {
            split(L[t], k);
            L[t] = splitRight;
            pull(t);
            splitRight = t;
        } else if (k >= before + len[t]) {
            split(R[t], k - before - len[t]);
            R[t] = splitLeft;
            pull(t);
            splitLeft = t;
        } else {
            int o = k - before, rest = len[t] - o, other;
            if (turned[t] != 0) {
                other = make(start[t], rest);
                start[t] += rest;
            } else {
                other = make(start[t] + o, rest);
            }
            turned[other] = turned[t];
            len[t] = o;
            int tail = R[t];
            R[t] = 0;
            pull(t);
            splitLeft = t;
            splitRight = join(other, tail);
        }
    }

    // Each order is {type, a, b, c}. Return the answers to types 3 and 4.
    static List<Integer> chainAnswers(int n, int[][] orders) {
        TreeMap<Integer, Integer> nodeOf = new TreeMap<>();
        for (int[] o : orders)
            if (o[0] == 4) nodeOf.put(o[1], 0);
        int root = 0;
        long at = 1;
        for (int x : new ArrayList<>(nodeOf.keySet())) {
            if (x > at) root = join(root, make((int) at, (int) (x - at)));
            int node = make(x, 1);
            nodeOf.put(x, node);
            root = join(root, node);
            at = (long) x + 1;
        }
        if (at <= n) root = join(root, make((int) at, (int) (n - at + 1)));
        List<Integer> answers = new ArrayList<>();
        for (int[] o : orders) {  // viz: order
            if (o[0] == 1 || o[0] == 2) {
                split(root, o[1] - 1);
                int a = splitLeft;
                split(splitRight, o[2] - o[1] + 1);
                int b = splitLeft, c = splitRight;
                if (o[0] == 1) {
                    lazy[b] ^= 1;
                    root = join(join(a, b), c);
                } else {
                    split(join(a, c), o[3] - 1);
                    int f = splitRight;
                    root = join(join(splitLeft, b), f);
                }
            } else if (o[0] == 3) {
                int p = o[1], t = root;
                while (true) {
                    push(t);
                    int before = total[L[t]];
                    if (p <= before) {
                        t = L[t];
                    } else if (p > before + len[t]) {
                        p -= before + len[t];
                        t = R[t];
                    } else {
                        int k = p - before - 1;
                        answers.add(start[t] + (turned[t] != 0 ? len[t] - 1 - k : k));
                        break;
                    }
                }
            } else {
                int node = nodeOf.get(o[1]);
                ArrayList<Integer> path = new ArrayList<>();
                path.add(node);
                while (path.get(path.size() - 1) != root) path.add(P[path.get(path.size() - 1)]);
                for (int i = path.size() - 1; i >= 0; i--) push(path.get(i));
                int place = total[L[node]] + 1;
                for (int i = 0; i + 1 < path.size(); i++) {
                    int up = path.get(i + 1);
                    if (R[up] == path.get(i)) place += total[L[up]] + len[up];
                }
                answers.add(place);
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] orders = new int[q][4];
        for (int[] o : orders) {
            o[0] = in.nextInt();
            o[1] = in.nextInt();
            if (o[0] <= 2) o[2] = in.nextInt();
            if (o[0] == 2) o[3] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : chainAnswers(n, orders)) out.append(v).append('\n');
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

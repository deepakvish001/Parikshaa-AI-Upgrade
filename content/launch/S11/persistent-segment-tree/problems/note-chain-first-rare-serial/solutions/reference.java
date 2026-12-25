import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[500005], R = new int[500005], low = new int[500005];
    static int used = 1;

    static int put(int old, int lo, int hi, int pos, int value) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        if (lo == hi) {
            low[node] = value;
            return node;
        }
        int mid = (lo + hi) / 2;
        if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
        else R[node] = put(R[old], mid + 1, hi, pos, value);
        low[node] = Math.min(low[L[node]], low[R[node]]);
        return node;
    }

    // s[1..n] serials, p[2..n] parents; question i is locked as x[i], y[i]. Return the answers.
    static int[] missingSerial(int n, int t, int[] s, int[] p, int q, int[] x, int[] y) {
        int top = n + 1;
        int[] first = new int[n + 1], next = new int[n + 1];
        for (int i = n; i >= 2; i--) {
            next[i] = first[p[i]];
            first[p[i]] = i;
        }
        List<List<Integer>> mentions = new ArrayList<>();
        for (int i = 0; i <= n; i++) mentions.add(new ArrayList<>());
        int[] root = new int[n + 1], depth = new int[n + 1], todo = new int[2 * n + 5];
        int size = 0;
        todo[size++] = 1;
        while (size > 0) {
            int v = todo[--size];
            if (v < 0) {
                List<Integer> done = mentions.get(s[-v]);
                done.remove(done.size() - 1);
                continue;
            }
            depth[v] = depth[p[v]] + 1;
            List<Integer> seen = mentions.get(s[v]);
            seen.add(depth[v]);
            root[v] = root[p[v]];
            if (seen.size() >= t) root[v] = put(root[p[v]], 1, top, s[v], seen.get(seen.size() - t));
            todo[size++] = -v;
            for (int child = first[v]; child != 0; child = next[child]) todo[size++] = child;
        }
        int[] answers = new int[q];
        int last = 0;
        for (int i = 0; i < q; i++) {
            int v = x[i] ^ last, m = y[i] ^ last;
            int limit = depth[v] - m + 1;
            int node = root[v], lo = 1, hi = top;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (low[L[node]] < limit) {
                    node = L[node];
                    hi = mid;
                } else {
                    node = R[node];
                    lo = mid + 1;
                }
            }
            last = lo;
            answers[i] = lo;  // viz: unlock
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), t = in.nextInt();
        int[] s = new int[n + 1], p = new int[n + 1], x = new int[q], y = new int[q];
        for (int i = 1; i <= n; i++) s[i] = in.nextInt();
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int value : missingSerial(n, t, s, p, q, x, y)) out.append(value).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[2000005], R = new int[2000005], full = new int[2000005];
    static int used = 1;

    static int put(int old, int lo, int hi, int pos, int value) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        if (lo == hi) {
            full[node] = value;
            return node;
        }
        int mid = lo + (hi - lo) / 2;
        if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
        else R[node] = put(R[old], mid + 1, hi, pos, value);
        full[node] = full[L[node]] + full[R[node]];
        return node;
    }

    static int firstEmpty(int node, int n, int start) {
        int lo = 1, hi = n, spare = -1, slo = 0, shi = 0;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (start <= mid) {
                if (full[R[node]] < hi - mid) {
                    spare = R[node];
                    slo = mid + 1;
                    shi = hi;
                }
                node = L[node];
                hi = mid;
            } else {
                node = R[node];
                lo = mid + 1;
            }
        }
        if (full[node] == 0) return lo;
        if (spare < 0) return -1;
        node = spare;
        lo = slo;
        hi = shi;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (full[L[node]] < mid - lo + 1) {
                node = L[node];
                hi = mid;
            } else {
                node = R[node];
                lo = mid + 1;
            }
        }
        return lo;
    }

    // order i (0-based) is (t[i], v[i], p[i]). Return the answers of the orders with t = 1.
    static List<Integer> freeBoxes(int n, int q, int[] t, int[] v, int[] p) {
        int[] root = new int[q + 1];
        List<Integer> answers = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int base = root[v[i]], box = p[i], value = 0;
            if (t[i] == 1) {
                box = firstEmpty(base, n, p[i]);
                value = 1;
                answers.add(box);  // viz: order
            }
            root[i + 1] = box > 0 ? put(base, 1, n, box, value) : base;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] t = new int[q], v = new int[q], p = new int[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            v[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : freeBoxes(n, q, t, v, p)) out.append(x).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[750005], R = new int[750005], num = new int[750005];
    static long[] mark = new long[750005];
    static int used = 1;

    static int put(int old, int lo, int hi, int pos, long w) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        num[node] = num[old] + 1;
        mark[node] = mark[old] + w;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) L[node] = put(L[old], lo, mid, pos, w);
            else R[node] = put(R[old], mid + 1, hi, pos, w);
        }
        return node;
    }

    // a[0..n-1] are the codes; comparison i is l1[i], r1[i], l2[i], r2[i]. Return {code, first, second} for each.
    static int[][] firstDifference(int n, int[] a, int q, int[] l1, int[] r1, int[] l2, int[] r2) {
        int[] codes = Arrays.stream(a).sorted().distinct().toArray();
        int top = codes.length - 1;
        Random rng = new Random();
        long[] weight = new long[codes.length];
        for (int i = 0; i < codes.length; i++) weight[i] = 1 + rng.nextInt(Integer.MAX_VALUE);
        int[] root = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int pos = Arrays.binarySearch(codes, a[i]);
            root[i + 1] = put(root[i], 0, top, pos, weight[pos]);
        }
        int[][] answers = new int[q][];
        for (int i = 0; i < q; i++) {
            int p = root[r1[i]], o = root[l1[i] - 1], s = root[r2[i]], t = root[l2[i] - 1];
            if (num[p] - num[o] == num[s] - num[t] && mark[p] - mark[o] == mark[s] - mark[t]) {
                answers[i] = new int[] {-1, 0, 0};  // viz: alike
                continue;
            }
            int lo = 0, hi = top;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                int x = L[p], y = L[o], z = L[s], w = L[t];
                if (num[x] - num[y] != num[z] - num[w] || mark[x] - mark[y] != mark[z] - mark[w]) {
                    p = x;
                    o = y;
                    s = z;
                    t = w;
                    hi = mid;
                } else {
                    p = R[p];
                    o = R[o];
                    s = R[s];
                    t = R[t];
                    lo = mid + 1;
                }
            }
            answers[i] = new int[] {codes[lo], num[p] - num[o], num[s] - num[t]};  // viz: verdict
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], l1 = new int[q], r1 = new int[q], l2 = new int[q], r2 = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l1[i] = in.nextInt();
            r1[i] = in.nextInt();
            l2[i] = in.nextInt();
            r2[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] row : firstDifference(n, a, q, l1, r1, l2, r2)) {
            if (row[0] < 0) out.append("-1\n");
            else out.append(row[0]).append(' ').append(row[1]).append(' ').append(row[2]).append('\n');
        }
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[800005], R = new int[800005], num = new int[800005];
    static int used = 1;

    static int put(int old, int lo, int hi, int pos) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        num[node] = num[old] + 1;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) L[node] = put(L[old], lo, mid, pos);
            else R[node] = put(R[old], mid + 1, hi, pos);
        }
        return node;
    }

    static int upto(int node, int n, int end) {
        if (end >= n) return num[node];
        if (end <= 0) return 0;
        int lo = 1, hi = n, found = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (end <= mid) {
                node = L[node];
                hi = mid;
            } else {
                found += num[L[node]];
                node = R[node];
                lo = mid + 1;
            }
        }
        return found + num[node];
    }

    // y[0..n-1] are the years; visitor i is p[i], year[i], k[i]. Return the reaches.
    static int[] walkDistance(int n, int[] y, int q, int[] p, int[] year, int[] k) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) y[i] * 100000 + i + 1;
        Arrays.sort(order);
        int[] years = new int[n], root = new int[n + 1], answers = new int[q];
        for (int i = 0; i < n; i++) {
            years[i] = (int) (order[i] / 100000);
            root[i + 1] = put(root[i], 1, n, (int) (order[i] % 100000));
        }
        for (int i = 0; i < q; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (years[mid] <= year[i]) lo = mid + 1;
                else hi = mid;
            }
            int version = root[lo];
            if (num[version] < k[i]) {
                answers[i] = -1;
                continue;
            }
            int low = 0, high = n - 1;
            while (low < high) {
                int d = (low + high) / 2;
                if (upto(version, n, p[i] + d) - upto(version, n, p[i] - d - 1) >= k[i]) {  // viz: probe
                    high = d;
                } else {
                    low = d + 1;
                }
            }
            answers[i] = low;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] y = new int[n], p = new int[q], year = new int[q], k = new int[q];
        for (int i = 0; i < n; i++) y[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            p[i] = in.nextInt();
            year[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : walkDistance(n, y, q, p, year, k)) out.append(x).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[1400005], R = new int[1400005], num = new int[1400005];
    static int used = 1;

    static int add(int old, int lo, int hi, int pos, int step) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        num[node] = num[old] + step;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) L[node] = add(L[old], lo, mid, pos, step);
            else R[node] = add(R[old], mid + 1, hi, pos, step);
        }
        return node;
    }

    // a[0..n-1] are the reader numbers; question i is l[i], k[i]. Return the slip numbers.
    static int[] regularSlip(int n, int[] a, int q, int[] l, int[] k) {
        int[] after = new int[n + 2], seen = new int[n + 1], root = new int[n + 2], answers = new int[q];
        for (int i = n; i >= 1; i--) {
            int reader = a[i - 1];
            int second = seen[reader];
            after[i] = second;
            seen[reader] = i;
            int version = root[i + 1];
            if (second > 0) {
                version = add(version, 1, n, second, 1);
                if (after[second] > 0) version = add(version, 1, n, after[second], -1);
            }
            root[i] = version;
        }
        for (int i = 0; i < q; i++) {
            int node = root[l[i]], need = k[i];
            if (num[node] < need) {
                answers[i] = -1;
                continue;
            }
            int lo = 1, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2, here = num[L[node]];
                if (need <= here) {
                    node = L[node];
                    hi = mid;
                } else {
                    need -= here;
                    node = R[node];
                    lo = mid + 1;
                }
            }
            answers[i] = lo;  // viz: found
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], l = new int[q], k = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : regularSlip(n, a, q, l, k)) out.append(x).append('\n');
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

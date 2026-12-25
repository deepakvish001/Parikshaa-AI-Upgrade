import java.io.*;
import java.util.*;

public class Main {
    static int[] left = new int[8000000], right = new int[8000000], sum = new int[8000000];
    static int used = 1;

    static int addAt(int node, int lo, int hi, int pos, int delta) {
        int copy = used++;
        left[copy] = left[node];
        right[copy] = right[node];
        sum[copy] = sum[node] + delta;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos <= mid) left[copy] = addAt(left[node], lo, mid, pos, delta);
            else right[copy] = addAt(right[node], mid + 1, hi, pos, delta);
        }
        return copy;
    }

    // a[i] is the case number of box i + 1; question j is (x[j], y[j]). Return the answers.
    static int[] countRuns(int[] a, int[] x, int[] y) {
        int n = a.length, top = 0;
        int[] last = new int[n + 2], version = new int[n + 1];
        for (int r = 1; r <= n; r++) {
            int v = a[r - 1];
            for (int w = v; w >= v - 1; w--)
                if (w >= 1 && last[w] > last[w + 1]) {
                    top = addAt(top, 1, n, last[w], -1);
                    if (last[w + 1] != 0) top = addAt(top, 1, n, last[w + 1], 1);
                }
            last[v] = r;
            top = addAt(top, 1, n, r, 1);
            if (last[v + 1] != 0) top = addAt(top, 1, n, last[v + 1], -1);
            version[r] = top;
        }
        int[] answers = new int[x.length];
        int previous = 0;
        for (int j = 0; j < x.length; j++) {
            int l = (x[j] + previous) % n + 1, r = (y[j] + previous) % n + 1;
            if (l > r) {
                int t = l;
                l = r;
                r = t;
            }
            int node = version[r], lo = 1, hi = n, total = 0;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (l <= mid) {
                    total += sum[right[node]];
                    node = left[node];
                    hi = mid;
                } else {
                    node = right[node];
                    lo = mid + 1;
                }
            }
            previous = total + sum[node];  // viz: ask
            answers[j] = previous;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], x = new int[q], y = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < q; j++) {
            x[j] = in.nextInt();
            y[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : countRuns(a, x, y)) out.append(answer).append(' ');
        System.out.println(out.toString().trim());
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

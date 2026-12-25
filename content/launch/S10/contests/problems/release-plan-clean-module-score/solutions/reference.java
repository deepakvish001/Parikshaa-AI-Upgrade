import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -(1L << 60);
    static int sz;
    static long[] tp, ad;

    static void pull(int v) {
        for (v >>= 1; v > 0; v >>= 1) tp[v] = Math.max(tp[2 * v], tp[2 * v + 1]) + ad[v];
    }

    static void update(int left, int right, long delta) {
        if (left >= right) return;
        left += sz;
        right += sz;
        int first = left, fin = right - 1;
        for (; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) {
                tp[left] += delta;
                ad[left] += delta;
                left++;
            }
            if ((right & 1) == 1) {
                --right;
                tp[right] += delta;
                ad[right] += delta;
            }
        }
        pull(first);
        pull(fin);
    }

    static long query(int left, int right) {
        left += sz;
        right += sz;
        int x = left, y = right - 1;
        long head = LOW, tail = LOW;
        while (x > 0) {
            if (left < right) {
                if ((left & 1) == 1) head = Math.max(head, tp[left++]);
                if ((right & 1) == 1) tail = Math.max(tail, tp[--right]);
                left >>= 1;
                right >>= 1;
            }
            x >>= 1;
            y >>= 1;
            head += ad[x];
            tail += ad[y];
        }
        return Math.max(head, tail);
    }

    // Return the largest score.
    static long bestScore(int n, int k, long p, int[] a) {
        sz = 1;
        while (sz <= n) sz *= 2;
        tp = new long[2 * sz];
        ad = new long[2 * sz];
        Arrays.fill(tp, LOW);
        tp[sz] = 0;
        pull(sz);
        HashMap<Integer, Integer> last = new HashMap<>(), before = new HashMap<>();
        long score = 0;
        for (int i = 1; i <= n; i++) {
            int v = a[i - 1];
            int r = last.getOrDefault(v, 0);
            int q = before.getOrDefault(v, 0);
            update(r, i, 1);
            update(q, r, -1);
            before.put(v, r);
            last.put(v, i);
            score = query(Math.max(0, i - k), i) - p;  // viz: best
            tp[sz + i] = score;
            pull(sz + i);
        }
        return score;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long p = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestScore(n, k, p, a));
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

import java.io.*;
import java.util.*;

public class Main {
    static int N, K, base, firstAt;
    static long answer;
    static long[] pre, prv, cur;
    static int[] pk;

    static void layer(int lo, int hi, int a, int b) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, cut = a;
        long best = -1;
        for (int j = a; j <= b && j < mid; j++) {
            long value = prv[j - base] + (pre[mid] - pre[j]) * (pre[mid] - pre[j]);
            if (best < 0 || value < best) { best = value; cut = j; }
        }
cur[mid - firstAt] = best;  // viz: fill
        pk[mid - firstAt] = cut;
        layer(lo, mid - 1, a, cut);
        layer(mid + 1, hi, cut, b);
    }

    static int[] solve(int start, int[] low, int[] high) {
        int[][] picks = new int[K + 1][];
        int[] from = new int[K + 1];
        prv = new long[1];
        base = start;
        for (int gate = 1; gate <= K; gate++) {
            int first = gate == K ? start + N : Math.max(low[gate], start + gate);
            int last = gate == K ? start + N : Math.min(high[gate], start + N - K + gate);
            cur = new long[last - first + 1];
            pk = new int[last - first + 1];
            firstAt = first;
            layer(first, last, base, base + prv.length - 1);
            picks[gate] = pk;
            from[gate] = first;
            prv = cur;
            base = first;
        }
        answer = Math.min(answer, prv[0]);
        int[] cuts = new int[K + 1];
        Arrays.fill(cuts, start);
        int at = start + N;
        cuts[K] = at;
        for (int gate = K; gate > 1; gate--) {
            at = picks[gate][at - from[gate]];
            cuts[gate - 1] = at;
        }
        return cuts;
    }

    static void between(int s, int t, int[] low, int[] high) {
        if (t - s < 2) return;
        int mid = (s + t) / 2;
        int[] cuts = solve(mid, low, high);
        between(s, mid, low, cuts);
        between(mid, t, cuts, high);
    }

    // c[0..n-1] is the water of each field around the ring. Return the least total wear.
    static long leastWear(int n, int k, int[] c) {
        N = n;
        K = k;
        pre = new long[2 * n + 1];
        for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + c[i % n];
        answer = Long.MAX_VALUE;
        int[] none = new int[k + 1], all = new int[k + 1];
        Arrays.fill(all, 2 * n);
        int[] zero = solve(0, none, all);
        if (k > 1) {
            int end = zero[1];
            int[] other = solve(end, none, all);
            between(0, end, zero, other);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(leastWear(n, k, c));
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

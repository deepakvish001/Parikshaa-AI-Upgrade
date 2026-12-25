import java.io.*;
import java.util.*;

public class Main {
    static List<List<long[]>> choicesOf(int from, int to, long[] f, long[] r) {
        List<List<long[]>> bySize = new ArrayList<>();
        bySize.add(new ArrayList<>());
        bySize.get(0).add(new long[] {0, 0});
        for (int i = from; i < to; i++) {
            List<List<long[]>> next = new ArrayList<>();
            for (int c = 0; c <= bySize.size(); c++) {
                List<long[]> list = new ArrayList<>();
                if (c < bySize.size()) for (long[] p : bySize.get(c)) list.add(new long[] {p[0], p[1] + r[i]});
                if (c > 0) for (long[] p : bySize.get(c - 1)) list.add(new long[] {p[0] + f[i], p[1]});  // viz: member
                next.add(list);
            }
            bySize = next;
        }
        return bySize;
    }
    // f[i], r[i] for members 0..n-1. Return the largest possible smaller strength with exactly k in finance.
    static long weakerCommittee(int n, int k, long[] f, long[] r) {
        int half = n / 2;
        List<List<long[]>> first = choicesOf(0, half, f, r);
        List<List<long[]>> second = choicesOf(half, n, f, r);
        long best = 0;
        for (int c = 0; c < first.size(); c++) {
            int need = k - c;
            if (need < 0 || need >= second.size()) continue;
            List<long[]> g = second.get(need);
            int m = g.size();
            long[][] sorted = g.toArray(new long[0][]);
            Arrays.sort(sorted, (p, q) -> Long.compare(p[0] - p[1], q[0] - q[1]));
            long[] prefix = new long[m + 1], suffix = new long[m + 1];
            Arrays.fill(prefix, -1);
            Arrays.fill(suffix, -1);
            for (int j = 0; j < m; j++) prefix[j + 1] = Math.max(prefix[j], sorted[j][0]);
            for (int j = m - 1; j >= 0; j--) suffix[j] = Math.max(suffix[j + 1], sorted[j][1]);
            for (long[] p : first.get(c)) {
                long t = p[1] - p[0];
                int lo = 0, hi = m;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (sorted[mid][0] - sorted[mid][1] <= t) lo = mid + 1;
                    else hi = mid;
                }
                if (lo > 0) best = Math.max(best, p[0] + prefix[lo]);
                if (lo < m) best = Math.max(best, p[1] + suffix[lo]);
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] f = new long[n], r = new long[n];
        for (int i = 0; i < n; i++) {
            f[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(weakerCommittee(n, k, f, r));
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

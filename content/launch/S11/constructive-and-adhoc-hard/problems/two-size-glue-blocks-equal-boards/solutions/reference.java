import java.io.*;
import java.util.*;

public class Main {
    // Return the number of jobs and add lines {i, j, k} (boards from 1) to plan, or -1 if never equal.
    static long equalBoards(long[] a, List<long[]> plan) {
        int n = a.length;
        long total = 0, longest = 0, shortest = Long.MAX_VALUE;
        for (long v : a) {
            total += v;
            longest = Math.max(longest, v);
            shortest = Math.min(shortest, v);
        }
        if (n == 1) return 0;
        if (n % 3 == 0 && total % 3 != 0) return -1;
        long low = longest, high = longest + 4000000000L;
        while (low < high) {
            long T = (low + high) / 2, D = n * T - total, over = 0;
            for (long v : a) over += Math.max(0, 3 * (T - v) - D);
            if (2 * D >= 3 * (T - shortest) && over <= D) high = T;
            else low = T + 1;
        }
        long T = low, m = 0;
        long[] d = new long[n];
        while (true) {
            long D = n * T - total, odd = 0, over = 0;
            m = D / 3;
            for (int i = 0; i < n; i++) {
                d[i] = T - a[i];
                odd += d[i] % 2;
                over += Math.max(0, d[i] - m);
            }
            if (D % 3 == 0 && (T - shortest + 1) / 2 <= m && odd <= m && over <= m) break;
            T++;
        }
        long[] big = new long[n];
        long[] small = new long[n];
        long rest = m;
        for (int i = 0; i < n; i++) {
            big[i] = Math.max(0, d[i] - m);
            rest -= big[i];
        }
        for (int i = 0; i < n; i++) {
            long more = Math.min(rest, d[i] / 2 - big[i]);
            big[i] += more;  // viz: share
            rest -= more;
            small[i] = d[i] - 2 * big[i];
        }
        List<long[]> pairs = new ArrayList<>();
        int i = 0, j = n - 1;
        long done = 0;
        while (done < m) {
            if (small[i] == 0) i++;
            else if (big[j] == 0) j--;
            else {
                long k = Math.min(small[i], big[j]);
                pairs.add(new long[] {i, j, k});  // viz: match
                small[i] -= k;
                big[j] -= k;
                done += k;
            }
        }
        long bad = -1, need = 0;
        for (long[] p : pairs)
            if (p[0] == p[1]) {
                bad = p[0];
                need = p[2];
            }
        for (long[] p : pairs) {
            long u = p[0], v = p[1], c = p[2];
            if (u == v) continue;
            if (need > 0 && u != bad && v != bad) {
                long k = Math.min(c, need);
                plan.add(new long[] {bad + 1, v + 1, k});
                plan.add(new long[] {u + 1, bad + 1, k});
                c -= k;
                need -= k;
            }
            if (c > 0) plan.add(new long[] {u + 1, v + 1, c});
        }
        return m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            List<long[]> plan = new ArrayList<>();
            long m = equalBoards(a, plan);
            if (m < 0) {
                out.append("-1\n");
                continue;
            }
            out.append(m).append(' ').append(plan.size()).append('\n');
            for (long[] p : plan) out.append(p[0]).append(' ').append(p[1]).append(' ').append(p[2]).append('\n');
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

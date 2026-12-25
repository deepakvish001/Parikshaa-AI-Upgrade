import java.io.*;
import java.util.*;

public class Main {
    static long[] planReading(long limit, int[] read, int[] solve) {
        int n = read.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = solve[i] * 100000L + i;
        Arrays.sort(order);
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) rank[(int) (order[i] % 100000L)] = i;
        int size = 1;
        while (size < n) size *= 2;
        long[] cnt = new long[2 * size], total = new long[2 * size], pen = new long[2 * size];
        long[] best = {0, 0, 0};
        long clock = 0;
        for (int k = 1; k <= n; k++) {
            clock += read[k - 1];
            int v = size + rank[k - 1];
            cnt[v] = 1;
            total[v] = pen[v] = solve[k - 1];
            for (v /= 2; v > 0; v /= 2) {
                int a = 2 * v, b = a + 1;
                cnt[v] = cnt[a] + cnt[b];
                total[v] = total[a] + total[b];
                pen[v] = pen[a] + pen[b] + total[a] * cnt[b];
            }
            long left = limit - clock, count = 0, used = 0, cost = 0;
            if (left < 0) break;
            v = 1;
            while (v < size) {
                v *= 2;
                if (used + total[v] <= left) {
                    cost += pen[v] + used * cnt[v];
                    count += cnt[v];
                    used += total[v];
                    v++;
                }
            }
            if (used + total[v] <= left) {
                cost += pen[v] + used * cnt[v];
                count += cnt[v];
            }
            cost += count * clock;  // viz: card
            if (count > 0 && (count > best[0] || (count == best[0] && cost < best[1]))) best = new long[] {count, cost, k};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] read = new int[n], solve = new int[n];
        for (int i = 0; i < n; i++) {
            read[i] = in.nextInt();
            solve[i] = in.nextInt();
        }
        long[] p = planReading(limit, read, solve);
        System.out.println(p[0] + " " + p[1] + " " + p[2]);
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

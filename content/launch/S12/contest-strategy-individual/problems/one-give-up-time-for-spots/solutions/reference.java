import java.io.*;
import java.util.*;

public class Main {
    static long[] bestGiveUp(long limit, int[] need) {
        int n = need.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = need[i] * 1000000L + i;
        Arrays.sort(order);
        long[] cnt = new long[n + 1], tot = new long[n + 1];
        int top = 1;
        while (top * 2 <= n) top *= 2;
        long[] best = {0, 0, 0};
        int at = 0;
        while (at < n) {
            long c = order[at] / 1000000L;
            for (; at < n && order[at] / 1000000L == c; at++)
                for (int i = (int) (order[at] % 1000000L) + 1; i <= n; i += i & -i) {
                    cnt[i]++;
                    tot[i] += c;
                }
            long caught = 0, used = 0;
            int pos = 0;
            for (int step = top; step > 0; step /= 2) {
                int q = pos + step;
                if (q <= n && used + tot[q] + c * (q - caught - cnt[q]) <= limit) {
                    pos = q;
                    caught += cnt[q];
                    used += tot[q];
                }
            }
            if (caught > 0 && caught >= best[0]) {
                long before = 0, spent = 0;
                int i = 0;
                for (int step = top; step > 0; step /= 2) {
                    int q = i + step;
                    if (q <= n && before + cnt[q] < caught) {
                        i = q;
                        before += cnt[q];
                        spent += tot[q];
                    }
                }
                long last = spent + need[i] + c * (i - before);
                if (caught > best[0] || last < best[1]) best = new long[] {caught, last, c};
            }
            long here = caught;  // viz: cap
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] need = new int[n];
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        long[] r = bestGiveUp(limit, need);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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

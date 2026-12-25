import java.io.*;
import java.util.*;

public class Main {
    // Return {heaviest, a[0], ..., a[n-1]}, or {-1}.
    static long[] rebuildRing(int n, int k, long[] b) {
        int g = n, r = k;
        while (r != 0) {
            int t = g % r;
            g = r;
            r = t;
        }
        long[] rise = new long[n], low = new long[g], high = new long[g];
        for (int start = 0; start < g; start++) {
            int at = start;
            long value = 0;
            for (int step = 0; step < n / g; step++) {
                rise[at] = value;  // viz: walk
                low[start] = Math.max(low[start], -value);
                high[start] = Math.max(high[start], value);
                value += b[(at + 1) % n] - b[at];
                at = (at + k) % n;
            }
            if (value != 0) return new long[] {-1};
        }
        long first = 0;
        for (int j = 0; j < k; j++) first += rise[j];
        long times = k / g, rest = b[0] - first;
        if (rest % times != 0) return new long[] {-1};
        long need = rest / times, lows = 0, highs = 0;
        for (int s = 0; s < g; s++) {
            lows += low[s];
            highs += high[s];
        }
        if (need < lows) return new long[] {-1};
        long top = (need + highs + g - 1) / g;
        for (int s = 0; s < g; s++) top = Math.max(top, low[s] + high[s]);
        long[] shift = low.clone();
        long extra = need - lows;
        for (int s = 0; s < g; s++) {
            long add = Math.min(extra, top - high[s] - shift[s]);
            shift[s] += add;  // viz: pour
            extra -= add;
        }
        long[] answer = new long[n + 1];
        answer[0] = top;
        for (int i = 0; i < n; i++) answer[i + 1] = shift[i % g] + rise[i];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        long[] answer = rebuildRing(n, k, b);
        StringBuilder out = new StringBuilder().append(answer[0]).append('\n');
        for (int i = 1; i < answer.length; i++) out.append(answer[i]).append(i + 1 < answer.length ? " " : "\n");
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

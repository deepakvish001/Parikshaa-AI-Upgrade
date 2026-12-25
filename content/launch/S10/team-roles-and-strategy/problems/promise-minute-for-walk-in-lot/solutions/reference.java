import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
    static long[] promiseTimes(int[] d, int[] c, int[] xs) {
        int n = d.length;
        long[][] lots = new long[n][];
        for (int i = 0; i < n; i++) lots[i] = new long[] {c[i], d[i]};
        Arrays.sort(lots, (a, b) -> Long.compare(a[0], b[0]));
        long[] done = new long[n + 1];
        long[] low = new long[n + 1];
        for (int i = 0; i < n; i++) done[i + 1] = done[i] + lots[i][1];
        low[n] = 1000000000000000000L;
        for (int i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], lots[i][0] - done[i + 1]);  // viz: spare
        long[] answer = new long[xs.length];
        for (int j = 0; j < xs.length; j++) {
            if (low[0] < 0) { answer[j] = -1; continue; }
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (low[mid] >= xs[j]) hi = mid;
                else lo = mid + 1;
            }
            answer[j] = done[lo] + xs[j];  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] d = new int[n], c = new int[n], xs = new int[q];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < q; i++) xs[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long t : promiseTimes(d, c, xs)) out.append(t).append(' ');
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

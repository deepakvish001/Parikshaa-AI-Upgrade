import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right greedy, but it throws a runner away when his range ends AT the size
    // (peek() <= s instead of peek() < s). A runner with range 3..7 can wear size 7.
    static int mostRunners(long[] lo, long[] hi, long[] sizes) {
        int n = lo.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(lo[x], lo[y]));
        long[] sorted = sizes.clone();
        Arrays.sort(sorted);
        PriorityQueue<Long> openEnds = new PriorityQueue<>();
        int p = 0, matched = 0;
        for (long s : sorted) {
            while (p < n && lo[order[p]] <= s) {
                openEnds.add(hi[order[p]]);
                p++;
            }
            while (!openEnds.isEmpty() && openEnds.peek() <= s) openEnds.poll();
            if (!openEnds.isEmpty()) {
                openEnds.poll();
                matched++;
            }
        }
        return matched;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt();
            long[] lo = new long[n], hi = new long[n], sizes = new long[m];
            for (int i = 0; i < n; i++) {
                lo[i] = in.nextLong();
                hi[i] = in.nextLong();
            }
            for (int j = 0; j < m; j++) sizes[j] = in.nextLong();
            out.append(mostRunners(lo, hi, sizes)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

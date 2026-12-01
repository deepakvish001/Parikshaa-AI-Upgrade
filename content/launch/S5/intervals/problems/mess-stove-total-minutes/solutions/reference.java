import java.io.*;
import java.util.*;

public class Main {
    // jobs[i] = {l, r}; the stove burns during [l, r), so a job ending at 20 and one starting at 20 join.
    // Returns {total minutes, number of burns}.
    static long[] stoveReport(long[][] jobs) {
        Arrays.sort(jobs, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long start = jobs[0][0], end = jobs[0][1];
        long total = 0;
        long burns = 1;
        for (int i = 1; i < jobs.length; i++) {
            long l = jobs[i][0], r = jobs[i][1];
            if (l <= end) {
                // Touches or overlaps the current burn: the flame never goes off. Keep the larger end.
                end = Math.max(end, r);  // viz: extend
            } else {
                // A real gap: the current burn is over. Count its minutes and light the stove again.
                total += end - start;
                start = l;
                end = r;
                burns += 1;  // viz: new
            }
        }
        total += end - start;
        return new long[] {total, burns};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[][] jobs = new long[n][2];
            for (int i = 0; i < n; i++) {
                jobs[i][0] = in.nextLong();
                jobs[i][1] = in.nextLong();
            }
            long[] res = stoveReport(jobs);
            out.append(res[0]).append(' ').append(res[1]).append('\n');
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

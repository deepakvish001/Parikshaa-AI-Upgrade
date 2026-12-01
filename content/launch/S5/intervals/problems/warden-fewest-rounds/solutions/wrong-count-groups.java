import java.io.*;
import java.util.*;

// Wrong: merges the stays that overlap into groups and prints the number of groups.
// A chain like [1, 3], [2, 6], [5, 9] is one group, but no single minute is inside all three stays.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[][] st = new long[n][2];
            for (int i = 0; i < n; i++) {
                st[i][0] = in.nextLong();
                st[i][1] = in.nextLong();
            }
            Arrays.sort(st, (x, y) -> Long.compare(x[0], y[0]));
            int groups = 1;
            long end = st[0][1];
            for (int i = 1; i < n; i++) {
                if (st[i][0] <= end) end = Math.max(end, st[i][1]);
                else {
                    groups++;
                    end = st[i][1];
                }
            }
            out.append(groups).append('\n');
        }
        System.out.print(out);
    }
}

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

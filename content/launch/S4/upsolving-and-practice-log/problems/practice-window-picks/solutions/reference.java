import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt(), k = in.nextInt();
        int lo = r + 100, hi = r + 200;  // the practice band, both ends included
        int[][] picks = new int[n][];    // each pick is {rating, id}
        int cnt = 0;
        for (int j = 0; j < n; j++) {
            int pid = in.nextInt(), rating = in.nextInt(), solved = in.nextInt();
            if (solved == 0 && lo <= rating && rating <= hi) {
                picks[cnt++] = new int[] {rating, pid};  // viz: keep
            }
        }
        // Sort ALL candidates by (rating, id) first; only then take the first k.
        Arrays.sort(picks, 0, cnt, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));  // viz: sorted
        StringBuilder out = new StringBuilder();
        int shown = Math.min(k, cnt);
        for (int j = 0; j < shown; j++) {
            out.append(picks[j][1]).append(' ').append(picks[j][0]).append('\n');  // viz: print
        }
        if (shown == 0) out.append("none\n");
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

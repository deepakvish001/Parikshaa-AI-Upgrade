import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] days = new long[4 * m];   // every review day, 4 per mistake
        for (int i = 0; i < m; i++) {
            long d = in.nextLong();
            days[4 * i] = d + 1; days[4 * i + 1] = d + 3; days[4 * i + 2] = d + 7; days[4 * i + 3] = d + 21;   // viz: mistake
        }
        Arrays.sort(days);
        int total = days.length;   // viz: sorted
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long l = in.nextLong(), r = in.nextLong();
            // first index with days[i] >= l (total if there is none)
            int lo = 0, hi = total - 1, first = total;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (days[mid] >= l) { first = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
            // last index with days[i] <= r (-1 if there is none)
            lo = 0; hi = total - 1;
            int last = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (days[mid] <= r) { last = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            int ans = last - first + 1;
            out.append(ans).append('\n');   // viz: query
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

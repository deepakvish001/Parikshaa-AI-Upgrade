import java.io.*;
import java.util.*;

public class Main {
    // Bug: never sorts. It only measures towers that are next to each other in the INPUT, but
    // 2 towers listed far apart can stand right next to each other on the beach.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int n = (int) st.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (long) st.nval;
        }
        long best = Long.MAX_VALUE;
        List<long[]> found = new ArrayList<>();
        for (int i = 0; i + 1 < n; i++) {
            long lo = Math.min(a[i], a[i + 1]), hi = Math.max(a[i], a[i + 1]);
            long gap = hi - lo;
            if (gap < best) {
                best = gap;
                found.clear();
            }
            if (gap == best) found.add(new long[] {lo, hi});
        }
        found.sort((x, y) -> Long.compare(x[0], y[0]));
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(found.size()).append('\n');
        for (long[] p : found) out.append(p[0]).append(' ').append(p[1]).append('\n');
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

public class Main {
    // Wrong: sorts the stalls by start as pairs and then binary searches both columns.
    // The starts are sorted, but the ends of stalls sorted by start are not, so the
    // binary search on the ends gives a wrong count.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int q = (int) st.nval;
        int[][] s = new int[n][2];
        for (int k = 0; k < n; k++) {
            st.nextToken();
            s[k][0] = (int) st.nval;
            st.nextToken();
            s[k][1] = (int) st.nval;
        }
        Arrays.sort(s, (x, y) -> Integer.compare(x[0], y[0]));
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st.nextToken();
            int p = (int) st.nval;
            int lo = 0, hi = n;
            while (lo < hi) { int m = (lo + hi) >>> 1; if (s[m][0] <= p) lo = m + 1; else hi = m; }
            int opened = lo;
            lo = 0; hi = n;
            while (lo < hi) { int m = (lo + hi) >>> 1; if (s[m][1] <= p) lo = m + 1; else hi = m; }
            int closed = lo;
            out.append(opened - closed).append('\n');
        }
        System.out.print(out);
    }
}

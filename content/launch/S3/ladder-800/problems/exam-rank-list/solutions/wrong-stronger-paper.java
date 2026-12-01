import java.io.*;
import java.util.*;

// Breaks a tie on the total with the STRONGER paper (the larger mark) instead of the
// weaker one. For the same total, a larger best paper means a smaller weaker paper, so
// the order of tied students comes out reversed.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[][] recs = new int[n][];
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int r = (int) st.nval;
                st.nextToken();
                int x = (int) st.nval;
                st.nextToken();
                int y = (int) st.nval;
                recs[i] = new int[] {x + y, Math.max(x, y), r};
            }
            Arrays.sort(recs, (p, q) -> {
                if (p[0] != q[0]) return Integer.compare(q[0], p[0]);
                if (p[1] != q[1]) return Integer.compare(q[1], p[1]);
                return Integer.compare(p[2], q[2]);
            });
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(recs[i][2]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

public class Main {
    // Bug: the total is a long, but the running finish time is an int. Each time fits in an
    // int, so it looks safe; 3 tasks of 10^9 minutes already finish at 3 * 10^9, which wraps.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedInputStream(System.in));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] p = new int[n];
            for (int k = 0; k < n; k++) {
                st.nextToken();
                p[k] = (int) st.nval;
            }
            Integer[] order = new Integer[n];
            for (int k = 0; k < n; k++) order[k] = k;
            Arrays.sort(order, (x, y) -> p[x] != p[y] ? Integer.compare(p[x], p[y]) : Integer.compare(x, y));
            int fin = 0;
            long total = 0;
            for (int i : order) {
                fin += p[i];
                total += fin;
            }
            out.append(total).append('\n');
            for (int k = 0; k < n; k++) out.append(order[k] + 1).append(k + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

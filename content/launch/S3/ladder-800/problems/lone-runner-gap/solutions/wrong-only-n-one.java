import java.io.*;
import java.util.*;

// Handles the lone runner (n = 1) with -1, but forgets that n >= 2 runners can all have
// the same time. Then nobody is left either, and it prints the sentinels: 0 - MAX_VALUE.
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
            int[] a = new int[n];
            int best = Integer.MAX_VALUE;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                a[i] = (int) st.nval;
                best = Math.min(best, a[i]);
            }
            if (n == 1) {
                out.append("-1\n");
                continue;
            }
            int lo = Integer.MAX_VALUE, hi = 0;
            for (int x : a) {
                if (x != best) {
                    lo = Math.min(lo, x);
                    hi = Math.max(hi, x);
                }
            }
            out.append(hi - lo).append('\n');
        }
        System.out.print(out);
    }
}

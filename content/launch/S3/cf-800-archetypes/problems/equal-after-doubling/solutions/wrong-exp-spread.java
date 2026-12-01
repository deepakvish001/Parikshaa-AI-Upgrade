import java.io.*;
import java.util.*;

// Right test for -1, but counts the moves as (largest power of 2) - (smallest power of 2),
// as if only 1 number had to grow. Every number below the top needs its own doublings.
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
            int firstOdd = -1, lo = 100, hi = -1;
            boolean same = true;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int x = (int) st.nval, e = 0;
                while (x % 2 == 0) { x /= 2; e++; }
                if (firstOdd == -1) firstOdd = x;
                else if (x != firstOdd) same = false;
                lo = Math.min(lo, e);
                hi = Math.max(hi, e);
            }
            out.append(same ? Integer.toString(hi - lo) : "-1").append('\n');
        }
        System.out.print(out);
    }
}

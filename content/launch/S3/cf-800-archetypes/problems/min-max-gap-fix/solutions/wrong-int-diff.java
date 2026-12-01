import java.io.*;
import java.util.*;

// Right idea, but keeps the positions and the 2 differences in int. Each position fits
// in an int, a difference of up to 4 * 10^9 does not: it wraps to a negative number.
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
            for (int i = 0; i < n; i++) {
                st.nextToken();
                a[i] = (int) st.nval;
            }
            int best = 0;
            if (n > 2) {
                Arrays.sort(a);
                best = Math.min(a[n - 1] - a[1], a[n - 2] - a[0]);
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}

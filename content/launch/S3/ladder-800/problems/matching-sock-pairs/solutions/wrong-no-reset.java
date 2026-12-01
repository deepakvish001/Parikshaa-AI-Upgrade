import java.io.*;
import java.util.*;

// 64-bit counts, but 1 array for the whole run that is never cleared: socks of an
// earlier shipment are still counted in the next one.
public class Main {
    static long[] cnt = new long[101];

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int c = (int) st.nval;
                st.nextToken();
                long a = (long) st.nval;
                cnt[c] += a;
            }
            long pairs = 0, extra = 0;
            for (int c = 1; c <= 100; c++) {
                pairs += cnt[c] / 2;
                extra += cnt[c] % 2;
            }
            out.append(pairs).append(' ').append(extra).append('\n');
        }
        System.out.print(out);
    }
}

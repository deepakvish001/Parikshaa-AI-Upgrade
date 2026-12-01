import java.io.*;
import java.util.*;

// Right idea, but demands that each kind is strictly increasing. 2 equal weights of the
// same kind are already in a fine order, so 2 2 is YES, not NO.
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
            int lastEven = 0, lastOdd = 0;
            boolean ok = true;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int x = (int) st.nval;
                if (x % 2 == 0) {
                    if (x <= lastEven) ok = false;
                    lastEven = x;
                } else {
                    if (x <= lastOdd) ok = false;
                    lastOdd = x;
                }
            }
            out.append(ok ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

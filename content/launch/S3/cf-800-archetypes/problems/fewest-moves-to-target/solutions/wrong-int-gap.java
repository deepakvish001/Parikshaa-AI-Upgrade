import java.io.*;
import java.util.*;

public class Main {
    // Bug: a and b fit in an int, so the gap is kept in an int too. When b - a passes
    // 2147483647 (it reaches 4 * 10^9) it wraps around, and the sign and the size are wrong.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedInputStream(System.in));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int a = (int) st.nval;
            st.nextToken();
            int b = (int) st.nval;
            int d = b - a;
            int ans;
            if (d == 0) ans = 0;
            else if (d > 0) ans = (d % 2 != 0) ? 1 : 2;
            else if (d % 2 == 0) ans = -d / 2;
            else ans = 1 + (-d + 1) / 2;
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

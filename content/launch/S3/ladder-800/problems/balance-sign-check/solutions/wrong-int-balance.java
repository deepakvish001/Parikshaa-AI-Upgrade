import java.io.*;
import java.util.*;

// Right remainder fix, but keeps the balance in an int. After a few thousand big
// deposits the balance passes 2^31 - 1 and wraps around to a negative number.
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
            st.nextToken();
            int m = (int) st.nval;
            st.nextToken();
            int r = (int) st.nval;
            int bal = 0;
            int lucky = 0;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                bal += (int) st.nval;
                int rem = ((bal % m) + m) % m;
                if (rem == r) lucky++;
            }
            out.append(lucky).append('\n');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

// Right rule, but counts odd cards with "x % 2 == 1". In Java -3 % 2 is -1, so every
// negative odd card is counted as even.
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
            int odd = 0;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                long x = (long) st.nval;
                if (x % 2 == 1) odd++;
            }
            boolean ok = odd >= 2 && odd % 2 == 0;
            out.append(ok ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

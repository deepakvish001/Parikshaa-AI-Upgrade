import java.io.*;
import java.util.*;

// WRONG: "if the first 2 weights differ, the first ladoo is the odd one".
// When the second ladoo is the odd one, the first 2 also differ, and it prints 1 instead of 2.
public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            st.nextToken();
            int n = (int) st.nval;
            int[] a = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
            int ans = 1;
            if (a[0] == a[1]) {
                for (int i = 2; i < n; i++) if (a[i] != a[0]) { ans = i + 1; break; }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

// Mistake: swaps neighbours (2 1 4 3 ...). For odd n the last student has no partner and keeps
// their own copy: 2 1 3 for n = 3.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            st.nextToken();
            int n = (int) st.nval;
            if (n == 1) {
                out.append("-1\n");
                continue;
            }
            int[] p = new int[n + 1];
            for (int i = 1; i <= n; i++) p[i] = i;
            for (int i = 1; i + 1 <= n; i += 2) {
                p[i] = i + 1;
                p[i + 1] = i;
            }
            for (int i = 1; i <= n; i++) out.append(p[i]).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
    }
}

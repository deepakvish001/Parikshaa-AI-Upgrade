import java.io.*;
import java.util.*;

// Mistake: treats every n up to 3 as impossible. But a line of 1 student has no neighbours at
// all, so "1" is a valid answer for n = 1, not -1.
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
            if (n <= 3) {
                out.append("-1\n");
                continue;
            }
            int printed = 0;
            for (int v = 2; v <= n; v += 2) out.append(v).append(++printed == n ? '\n' : ' ');
            for (int v = 1; v <= n; v += 2) out.append(v).append(++printed == n ? '\n' : ' ');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

// Reads every mark (good), but declares 'first' once, outside the loop over students,
// and only ever sets it when a failed mark is found. A student who passes everything
// then prints the answer of the student before.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        int first = 0;
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int p = (int) st.nval;
            boolean found = false;
            for (int i = 1; i <= n; i++) {
                st.nextToken();
                int x = (int) st.nval;
                if (!found && x < p) {
                    first = i;
                    found = true;
                }
            }
            out.append(first).append('\n');
        }
        System.out.print(out);
    }
}

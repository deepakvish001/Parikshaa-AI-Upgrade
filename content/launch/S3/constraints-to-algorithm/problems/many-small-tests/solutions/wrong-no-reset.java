import java.io.*;
import java.util.*;

public class Main {
    // Bug: never clears the table between vans. A PIN code seen in an earlier van still
    // looks "seen", so later vans miss stops: for vans [5, 2, 5] and [5, 7] it prints 2 and 1.
    static boolean[] seen = new boolean[1000001];

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            st.nextToken();
            int n = (int) st.nval;
            int count = 0;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int v = (int) st.nval;
                if (!seen[v]) {
                    seen[v] = true;
                    count++;
                }
            }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}

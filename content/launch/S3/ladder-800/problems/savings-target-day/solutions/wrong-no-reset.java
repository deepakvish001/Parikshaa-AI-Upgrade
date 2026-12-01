import java.io.*;
import java.util.*;

// Sets aarav = s for every test, but keeps diya as a field of the class that is set to 0
// only once. From the second test on, Diya's box starts with the money of the test before.
public class Main {
    static long diya = 0;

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
            long s = (long) st.nval;
            long[] a = new long[n], b = new long[n];
            for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (long) st.nval; }
            for (int i = 0; i < n; i++) { st.nextToken(); b[i] = (long) st.nval; }
            long aarav = s;
            int day = -1;
            for (int i = 0; i < n; i++) {
                diya += a[i];
                aarav += b[i];
                if (diya >= aarav) { day = i + 1; break; }
            }
            out.append(day).append('\n');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

// WRONG: the right idea, but prices and the total are int. 2 prices near 2*10^9 overflow.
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
            int[] c = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
            for (int i = 0; i < n; i++) { st.nextToken(); c[i] = (int) st.nval; }
            int m = 0;
            for (int i = 1; i < n; i++) if (a[i] < a[m]) m = i;
            int best = -1;
            for (int i = 0; i < n; i++) if (c[i] != c[m] && (best == -1 || a[i] < best)) best = a[i];
            if (best == -1) out.append("-1\n");
            else out.append(a[m] + best).append('\n');
        }
        System.out.print(out);
    }
}

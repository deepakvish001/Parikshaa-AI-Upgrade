import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts students with |h - m| < d, strictly. A student exactly d away from the
    // median is "within d" in the statement, so every such student is missed.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int d = (int) st.nval;
            int[] a = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
            int[] b = a.clone();
            Arrays.sort(b);
            int m = b[(n - 1) / 2], near = 0;
            for (int h : a) if (Math.abs(h - m) < d) near++;
            out.append(m).append(' ').append(near).append('\n');
        }
        System.out.print(out);
    }
}

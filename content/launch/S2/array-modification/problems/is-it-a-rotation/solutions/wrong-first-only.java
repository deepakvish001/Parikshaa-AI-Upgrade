import java.io.*;
import java.util.*;

public class Main {
    // Wrong: looks only at the first box. It answers the first k with a[k] == b[0] and
    // never checks the other boxes, so a b that only starts like a turn gets YES.
    static int findRotation(int[] a, int[] b) {
        for (int k = 0; k < a.length; k++) {
            if (a[k] == b[0]) return k;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] a = new int[n], b = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
            for (int i = 0; i < n; i++) { st.nextToken(); b[i] = (int) st.nval; }
            int k = findRotation(a, b);
            if (k == -1) out.append("NO");
            else out.append("YES ").append(k);
            out.append('\n');
        }
        System.out.print(out);
    }
}

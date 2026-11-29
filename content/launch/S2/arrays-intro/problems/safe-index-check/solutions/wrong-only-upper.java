import java.io.*;
import java.util.*;

public class Main {
    // Wrong: checks only the top end (k < n). A negative k such as -1 passes the check,
    // and a[-1] throws ArrayIndexOutOfBoundsException.
    static boolean isValidIndex(int[] a, int k) {
        return k < a.length;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        st.nextToken();
        int q = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            st.nextToken();
            int k = (int) st.nval;
            if (isValidIndex(a, k)) out.append(a[k]).append('\n');
            else out.append("INVALID\n");
        }
        System.out.print(out);
    }
}

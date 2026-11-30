import java.io.*;
import java.util.*;

public class Main {
    // Wrong: starts one box too late, at n - k + 1. The last copy reads a[n],
    // one past the end, so Java throws ArrayIndexOutOfBoundsException.
    static int[] lastK(int[] a, int k) {
        int n = a.length;
        int[] r = new int[k];
        for (int j = 0; j < k; j++) {
            r[j] = a[n - k + 1 + j];
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int k = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        int[] r = lastK(a, k);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < k; j++) {
            if (j > 0) out.append(' ');
            out.append(r[j]);
        }
        System.out.println(out);
    }
}

import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the running total in an int. Three days of 10^9 make 3 * 10^9,
    // which is more than 2^31 - 1, so the total wraps around to a negative number.
    static long[] runningTotals(int[] a) {
        int n = a.length;
        long[] r = new long[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += a[i];
            r[i] = total;
        }
        return r;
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
        long[] r = runningTotals(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(r[i]);
        }
        System.out.println(out);
    }
}

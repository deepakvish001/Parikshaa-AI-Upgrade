import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: assumes both branches sent at least 1 score and starts the distinct line
    // with min(a[0], b[0]). When a list is empty, a[0] or b[0] throws
    // ArrayIndexOutOfBoundsException (sample 2).
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(next());
        int m = Integer.parseInt(next());
        long[] b = new long[m];
        for (int k = 0; k < m; k++) b[k] = Long.parseLong(next());
        long last = Math.min(a[0], b[0]);
        StringBuilder line1 = new StringBuilder(), line2 = new StringBuilder();
        line2.append(last);
        int i = 0, j = 0;
        while (i < n || j < m) {
            long x = (j == m || (i < n && a[i] <= b[j])) ? a[i++] : b[j++];
            if (line1.length() > 0) line1.append(' ');
            line1.append(x);
            if (x != last) {
                line2.append(' ').append(x);
                last = x;
            }
        }
        System.out.print(line1 + "\n" + line2 + "\n");
    }
}

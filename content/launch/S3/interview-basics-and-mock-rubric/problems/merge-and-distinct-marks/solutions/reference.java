import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        // An empty list is an empty line: the loop simply reads the next line.
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(next());
        int m = Integer.parseInt(next());
        long[] b = new long[m];
        for (int k = 0; k < m; k++) b[k] = Long.parseLong(next());
        StringBuilder line1 = new StringBuilder(), line2 = new StringBuilder();
        boolean any = false;
        long last = 0;
        int i = 0, j = 0, kept = 0;
        while (i < n || j < m) {
            long x;
            char src;
            if (j == m || (i < n && a[i] <= b[j])) {
                x = a[i++];
                src = 'A';
            } else {
                x = b[j++];
                src = 'B';
            }
            if (line1.length() > 0) line1.append(' ');
            line1.append(x);
            if (!any || last != x) {
                if (any) line2.append(' ');
                line2.append(x);
                last = x;
                any = true;
                kept++;
            }
            int shown = kept;                                                  // viz: take
        }
        StringBuilder out = new StringBuilder();
        out.append(line1).append('\n').append(line2).append('\n');           // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int j = 1; j <= q; j++) {
            int k = Integer.parseInt(next());
            // long values: the difference of 2 values can reach 4 * 10^9, past Integer.MAX_VALUE.
            long[] a = new long[k];
            for (int i = 0; i < k; i++) a[i] = Long.parseLong(next());
            long best = 0;
            for (int i = 0; i + 1 < k; i++) {
                long d = Math.abs(a[i + 1] - a[i]);
                best = Math.max(best, d);                                      // viz: gap
            }
            out.append(best).append('\n');                                     // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

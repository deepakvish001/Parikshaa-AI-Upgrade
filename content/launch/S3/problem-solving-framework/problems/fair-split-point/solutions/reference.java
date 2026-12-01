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
        int n = Integer.parseInt(next());
        long[] a = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = Long.parseLong(next());
            total += a[i];
        }
        // long, not int: a prefix sum reaches 8 * 10^13 in size.
        long best = -1, pre = 0;
        int bestK = 0;
        for (int k = 1; k < n; k++) {
            pre += a[k - 1];
            long diff = Math.abs(2 * pre - total);
            if (best < 0 || diff < best) {
                best = diff;
                bestK = k;
            }
            long right = total - pre;                                          // viz: split
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(bestK).append('\n');              // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

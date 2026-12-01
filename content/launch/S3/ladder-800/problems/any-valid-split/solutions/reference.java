import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static long next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return Long.parseLong(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = (int) next();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = next(), d = next();
            long total = n * (n + 1) / 2;  // up to 5 * 10^9: long
            if (d > total || (total + d) % 2 != 0) {
                out.append("-1\n");                                            // viz: none
                continue;
            }
            long rest = (total + d) / 2;
            StringBuilder line = new StringBuilder();
            int k = 0;
            for (long w = n; w >= 1; w--) {
                if (w <= rest) {
                    if (k > 0) line.append(' ');
                    line.append(w);
                    k++;
                    rest -= w;                                                 // viz: take
                }
            }
            out.append(k).append('\n').append(line).append('\n');             // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

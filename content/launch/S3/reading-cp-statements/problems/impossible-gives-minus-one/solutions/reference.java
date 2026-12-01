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
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = Long.parseLong(next());
            long k = Long.parseLong(next());
            // the largest number q of k-coins that leaves an even, non-negative rest
            long q = x / k;
            if ((x - q * k) % 2 == 1) q--;
            long rest = x - q * k;                                             // viz: plan
            if (q < 0 || rest % 2 == 1) {
                out.append("-1\n");                                            // viz: impossible
            } else {
                out.append(q + rest / 2).append('\n');                         // viz: answer
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

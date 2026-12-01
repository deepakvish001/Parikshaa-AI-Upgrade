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
        for (int i = 0; i < t; i++) {
            int n = Integer.parseInt(next());
            // ways(k) = ways(k - 1) + 2 * ways(k - 2); ways(60) is about 7.7 * 10^17, so long.
            long prev2 = 1, prev1 = 1;
            for (int k = 2; k <= n; k++) {
                long cur = prev1 + 2 * prev2;                                  // viz: step
                prev2 = prev1;
                prev1 = cur;
            }
            out.append(prev1).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

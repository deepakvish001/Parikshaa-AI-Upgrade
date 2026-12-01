import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the right recurrence in int. ways(31) = 1431655765 still fits, but
    // ways(32) = 2863311531 passes 2147483647 and wraps to a negative number.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            int n = Integer.parseInt(next());
            int prev2 = 1, prev1 = 1;
            for (int k = 2; k <= n; k++) {
                int cur = prev1 + 2 * prev2;
                prev2 = prev1;
                prev1 = cur;
            }
            out.append(prev1).append('\n');
        }
        System.out.print(out);
    }
}

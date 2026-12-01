import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: puts EVERY value in the map first, then looks up x - a_i. When x = 2 * a_i and
    // a_i appears once, the map hands back i itself, and it prints "i i". On sample 1 it
    // prints 1 1 for 5 1 9 with x = 10, where the answer is 2 3.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            long x = Long.parseLong(next());
            long[] a = new long[n];
            HashMap<Long, Integer> where = new HashMap<>();
            for (int k = 0; k < n; k++) {
                a[k] = Long.parseLong(next());
                where.put(a[k], k + 1);
            }
            String ans = "-1";
            for (int i = 1; i <= n; i++) {
                Integer j = where.get(x - a[i - 1]);
                if (j != null) {
                    ans = Math.min(i, j) + " " + Math.max(i, j);
                    break;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

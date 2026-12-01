import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // True if deleting exactly 1 letter of s[lb .. lb + len] gives s[wb .. wb + len - 1].
    static boolean oneOff(String s, int wb, int lb, int len) {
        int i = 0;
        while (i < len && s.charAt(wb + i) == s.charAt(lb + i)) i++;
        for (int k = i; k < len; k++)
            if (s.charAt(wb + k) != s.charAt(lb + k + 1)) return false;
        return true;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            String s = next();
            boolean ans = false;
            // After exactly 1 deletion the length is n - 1 = 2m with m >= 1: n odd, n >= 3.
            if (n % 2 == 1 && n >= 3) {
                int m = n / 2;
                boolean leftOk = oneOff(s, 0, m, m);                           // viz: keep-left
                boolean rightOk = oneOff(s, m + 1, 0, m);                      // viz: keep-right
                ans = leftOk || rightOk;
            }
            out.append(ans ? "YES" : "NO").append('\n');                      // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

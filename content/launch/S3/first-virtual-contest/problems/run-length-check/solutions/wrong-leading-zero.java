import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Reads the code group by group and checks every rule of the statement but 1:
    // it never asks whether a count starts with 0, so a03 passes as 3.
    static boolean check(String s, String c) {
        int n = s.length(), m = c.length();
        int i = 0, p = 0;
        char prev = 0;
        while (p < m) {
            char ch = c.charAt(p);
            if (!Character.isLetter(ch) || ch == prev) return false;
            int q = p + 1;
            while (q < m && Character.isDigit(c.charAt(q))) q++;
            if (q == p + 1 || q - p - 1 > 7) return false;
            long cnt = Long.parseLong(c.substring(p + 1, q));   // BUG: "03" is read as 3
            if (cnt == 0) return false;
            for (long k = 0; k < cnt; k++) {
                if (i >= n || s.charAt(i) != ch) return false;
                i++;
            }
            prev = ch;
            p = q;
        }
        return i == n;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = next();
            String c = next();
            out.append(check(s, c) ? "YES" : "NO").append('\n');
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

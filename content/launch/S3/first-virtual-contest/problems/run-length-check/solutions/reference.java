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
            String s = next();
            String c = next();
            int n = s.length();
            StringBuilder code = new StringBuilder();
            int i = 0;
            while (i < n) {
                // Find the end j of the run that starts at i: s[i..j-1] are equal letters.
                int j = i;
                while (j < n && s.charAt(j) == s.charAt(i)) j++;
                code.append(s.charAt(i)).append(j - i);                        // viz: group
                i = j;
            }
            // The right code is unique, so the clerk's code is right only if it is the same string.
            boolean ok = code.toString().equals(c);
            out.append(ok ? "YES" : "NO").append('\n');                       // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

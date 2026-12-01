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
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            char[] s = next().toCharArray();
            // Blocks of equal neighbours in the straight string, then join the ends of the circle.
            int runs = 1;
            for (int i = 1; i < n; i++) {
                if (s[i] != s[i - 1]) {
                    runs++;                                                    // viz: run
                }
            }
            if (runs > 1 && s[0] == s[n - 1]) {
                runs--;                                                        // viz: wrap
            }
            out.append(n - runs).append('\n');                                 // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

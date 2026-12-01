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
            String s = next();
            int r = 0;
            for (int i = 0; i < n; i++) if (s.charAt(i) == 'R') r++;
            int g = n - r;                                                     // viz: count
            if (n % 2 == 1) {
                out.append("-1\n");                                            // viz: odd
            } else {
                out.append(Math.abs(r - g) / 2).append('\n');                  // viz: answer
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

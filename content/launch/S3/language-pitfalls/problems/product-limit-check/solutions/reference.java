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
        int n = Integer.parseInt(next());
        long L = Long.parseLong(next());
        StringBuilder out = new StringBuilder();
        int yes = 0;
        for (int i = 1; i <= n; i++) {
            // long, not int: a * b of 2 longs is a 64-bit multiply, and it fits.
            long a = Long.parseLong(next());
            long b = Long.parseLong(next());
            long p = a * b;
            String ans = (p <= L) ? "YES" : "NO";
            if (p <= L) yes++;
            out.append(ans).append('\n');                                      // viz: check
        }
        out.append(yes).append('\n');                                          // viz: count
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

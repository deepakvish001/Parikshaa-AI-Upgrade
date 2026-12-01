import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // The exact integer cube root of y: Math.cbrt can be a tiny bit off, so round
    // and then correct with integer checks.
    static long icbrt(long y) {
        long b = Math.round(Math.cbrt((double) y));
        while (b > 0 && b * b * b > y) b--;
        while ((b + 1) * (b + 1) * (b + 1) <= y) b++;
        return b;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = Long.parseLong(next());
            int count = 0;
            // a <= b means 2 * a^3 <= x: "<=", not "<", or the pair a = b is lost.
            for (long a = 1; 2 * a * a * a <= x; a++) {
                long rest = x - a * a * a;
                long b = icbrt(rest);
                if (b * b * b == rest) count++;                                // viz: found
            }
            out.append(count).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

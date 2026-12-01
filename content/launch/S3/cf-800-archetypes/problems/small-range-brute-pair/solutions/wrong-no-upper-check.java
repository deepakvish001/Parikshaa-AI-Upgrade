import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: a runs over 1..100, but b = p / 2 - a is never checked against 100. For
    // x = 150, p = 302 it prints "1 150", though no side may pass 100 metres.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            long x = Long.parseLong(next()), p = Long.parseLong(next());
            String ans = "-1";
            if (p % 2 == 0) {
                long q = p / 2;
                for (long a = 1; a <= 100; a++) {
                    long b = q - a;
                    if (b < a) break;
                    if (a * b == x) {
                        ans = a + " " + b;
                        break;
                    }
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

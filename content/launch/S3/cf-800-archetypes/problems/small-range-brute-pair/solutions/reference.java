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
            int x = Integer.parseInt(next()), p = Integer.parseInt(next());
            String ans = "-1";
            // Try all 100 values of a; b = p / 2 - a. b <= 100 is checked before the product.
            if (p % 2 == 0) {
                int q = p / 2;
                for (int a = 1; a <= 100; a++) {
                    int b = q - a;
                    if (b < a) break;
                    if (b <= 100) {
                        int area = a * b;                                      // viz: check
                        if (area == x) {
                            ans = a + " " + b;
                            break;
                        }
                    }
                }
            }
            out.append(ans).append('\n');                                      // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}

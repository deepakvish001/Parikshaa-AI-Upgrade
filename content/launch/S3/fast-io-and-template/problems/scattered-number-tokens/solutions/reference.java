import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    // The next number, wherever it is: a used-up or blank line just makes the loop read the
    // next line. This is the piece of the template that makes the layout of the input irrelevant.
    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        int n = Integer.parseInt(next());
        long total = 0, best = 0;
        int bestPos = 0;
        for (int i = 1; i <= n; i++) {
            long x = Long.parseLong(next());
            total += x;                                                        // viz: add
            if (i == 1 || x > best) {
                best = x;
                bestPos = i;                                                   // viz: best
            }
        }
        out.println(total);
        out.println(best + " " + bestPos);
        out.flush();
    }
}

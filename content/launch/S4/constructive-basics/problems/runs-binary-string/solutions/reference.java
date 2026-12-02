import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            int a = in.nextInt(), b = in.nextInt(), x = in.nextInt();
            if (x > 2 * Math.min(a, b)) {  // x changes need x + 1 runs, and the runs of 1 letter alternate with the other
                out.append("-1\n");   // viz: none
                continue;
            }
            // start with the letter we have more of: it gets the extra run when x + 1 is odd
            char big = '0', small = '1';
            int p = a, q = b;
            if (a < b) { big = '1'; small = '0'; p = b; q = a; }
            int runs = x + 1;
            int nbig = (runs + 1) / 2;   // runs of the more frequent letter
            int nsmall = runs / 2;       // runs of the other letter
            for (int j = 0; j < runs; j++) {
                char ch;
                int length;
                if (j % 2 == 0) {
                    ch = big;
                    length = (j == 0) ? p - (nbig - 1) : 1;   // all extra copies go in the first run
                } else {
                    ch = small;
                    length = (j == 1) ? q - (nsmall - 1) : 1;
                }
                for (int r = 0; r < length; r++) out.append(ch);   // viz: run
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

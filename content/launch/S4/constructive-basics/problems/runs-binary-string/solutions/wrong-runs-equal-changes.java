import java.io.*;
import java.util.*;

public class Main {
    // Bug: mixes up changes and runs. It builds x runs instead of x + 1, so the string has
    // x - 1 changes (and for x = 1 a single run that cannot hold both letters).
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            int a = in.nextInt(), b = in.nextInt(), x = in.nextInt();
            if (x > 2 * Math.min(a, b)) {
                out.append("-1\n");
                continue;
            }
            char big = '0', small = '1';
            int p = a, q = b;
            if (a < b) { big = '1'; small = '0'; p = b; q = a; }
            int runs = x;
            int nbig = (runs + 1) / 2, nsmall = runs / 2;
            for (int j = 0; j < runs; j++) {
                if (j % 2 == 0) {
                    int length = (j == 0) ? p - (nbig - 1) : 1;
                    for (int r = 0; r < length; r++) out.append(big);
                } else {
                    int length = (j == 1) ? q - (nsmall - 1) : 1;
                    for (int r = 0; r < length; r++) out.append(small);
                }
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}

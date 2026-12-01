import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt(), c = in.nextInt();
            if (r == 1 && c == 1) {
                out.append("0\n");
                continue;
            }
            // BUG: gives the rows the badges 2..r+1 and the columns r+2..r+c+1 ("1 is too
            // small to be a gcd"), so all badges differ but the largest is r + c + 1, not r + c
            for (int i = 1; i <= r; i++)
                for (int j = 1; j <= c; j++)
                    out.append((long) (i + 1) * (r + 1 + j)).append(j < c ? ' ' : '\n');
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

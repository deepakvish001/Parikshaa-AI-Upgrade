import java.io.*;
import java.util.*;

// Mistake: finds the top bit as (int) (Math.log(x) / Math.log(2)). The logarithms are rounded in
// double, so for an all-1s ID like 2^50 - 1 the ratio comes out as 50.0 and the top bit is 1 too high.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            int h = x == 0 ? -1 : (int) (Math.log(x) / Math.log(2));
            out.append(h).append(' ').append(h + 1).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

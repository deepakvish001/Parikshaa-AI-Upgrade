import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads k as a long, but works out the largest possible count n * (n - 1) / 2 in int.
    // For n = 10^5 the product n * (n - 1) is about 10^10 and wraps around, so the limit becomes
    // 704982704 and a reachable k above it is answered with -1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            int n = in.nextInt();
            long k = in.nextLong();
            int most = n * (n - 1) / 2;
            if (k > most) {
                out.append("-1\n");
                continue;
            }
            long m = n, rest = k;
            boolean first = true;
            while (m > 0 && rest >= m - 1) {
                rest -= m - 1;
                if (!first) out.append(' ');
                out.append(m);
                first = false;
                m--;
            }
            if (m > 0) {
                if (!first) out.append(' ');
                out.append(rest + 1);
                for (long v = 1; v <= m; v++)
                    if (v != rest + 1) out.append(' ').append(v);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

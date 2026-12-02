import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            long n = in.nextLong(), k = in.nextLong();
            if (k > n * (n - 1) / 2) {  // even the reversed line has only n(n-1)/2 pairs
                out.append("-1\n");   // viz: none
                continue;
            }
            List<Long> line = new ArrayList<>();
            long m = n;     // the values not placed yet are exactly 1..m
            long rest = k;  // pairs still needed
            while (m > 0 && rest >= m - 1) {
                rest -= m - 1;   // m is bigger than all m - 1 values left
                line.add(m);   // viz: big
                m--;
            }
            if (m > 0) {
                // rest < m - 1: the value rest + 1 has exactly rest smaller values after it
                line.add(rest + 1);   // viz: pivot
                for (long v = 1; v <= m; v++)
                    if (v != rest + 1) line.add(v);
            }
            for (int i = 0; i < line.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(line.get(i));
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

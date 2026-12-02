import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] d = new long[m];   // the day each mistake was logged
        for (int i = 0; i < m; i++) d[i] = in.nextLong();
        // TODO: prepare what you need from d here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long l = in.nextLong(), r = in.nextLong();
            long ans = 0;   // TODO: how many reviews fall on days l..r
            out.append(ans).append('\n');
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

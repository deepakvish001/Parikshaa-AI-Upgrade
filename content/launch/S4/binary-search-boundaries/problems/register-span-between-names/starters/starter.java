import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] a = new String[n];   // the names of the sorted book
        for (int i = 0; i < n; i++) a[i] = in.next();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String x = in.next(), y = in.next();
            int ans = 0;   // TODO: the number of lines from the first x to the last y, or 0
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words fast. You only call in.next() / in.nextInt().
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

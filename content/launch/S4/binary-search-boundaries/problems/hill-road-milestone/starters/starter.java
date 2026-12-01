import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        // TODO: prepare what you need from h here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int first = -1, second = -1;   // TODO: the boards (1-based) that show x, or -1
            if (first == -1 && second == -1) out.append("-1");
            else if (first == -1) out.append(second);
            else if (second == -1) out.append(first);
            else out.append(first).append(' ').append(second);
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

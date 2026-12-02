import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] names = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1];   // a[1..n], each 1..6
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        // TODO: prepare what you need from a here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            int best = 0, cnt = 0;   // TODO: the most frequent category among the entries l..r
            out.append(names[best]).append(' ').append(cnt).append('\n');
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

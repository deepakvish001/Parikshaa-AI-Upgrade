import java.io.*;
import java.util.*;

public class Main {
    static int fairStart(int n, int k, String s) {
        int run = 0;
        for (int i = 0; i < n; i++) {
            run = s.charAt(i) == 'R' ? 0 : run + 1;  // viz: day
            if (run == k) return i - k + 2;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            out.append(fairStart(n, k, in.next())).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

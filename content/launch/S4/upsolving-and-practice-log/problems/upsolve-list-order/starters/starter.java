import java.io.*;
import java.util.*;

public class Main {
    static String solveOne(int n, int[] d, String s) {
        // TODO: d[i] is the difficulty of letter 'A' + i, s.charAt(i) is '1' if solved. Return the
        // upsolve list as letters separated by spaces, or "none".
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] d = new int[n];
            for (int i = 0; i < n; i++) d[i] = in.nextInt();
            String s = in.next();
            out.append(solveOne(n, d, s)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.nextLong() / in.next().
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

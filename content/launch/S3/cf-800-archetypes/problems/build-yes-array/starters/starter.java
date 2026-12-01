import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static void solve(long n, long s, StringBuilder out) {
        // TODO: append n different positive integers with sum s (any), or -1, and a newline
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = Long.parseLong(next()), s = Long.parseLong(next());
            solve(n, s, out);
        }
        System.out.print(out);
    }
}

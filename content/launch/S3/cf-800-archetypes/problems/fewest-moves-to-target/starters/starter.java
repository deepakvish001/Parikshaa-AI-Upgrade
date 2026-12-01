import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static long solve(long a, long b) {
        // TODO: the fewest presses (UP: + any positive odd number, DOWN: - 2) from a to b
        return 0;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = Long.parseLong(next()), b = Long.parseLong(next());
            out.append(solve(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            long n = Long.parseLong(next()), k = Long.parseLong(next());
            // Reachable steps: k, k + 2, ..., 3k (long: 3k can pass 2^31 - 1).
            long extra = n - k;                                                // viz: extra
            boolean ok = extra >= 0 && extra % 2 == 0 && extra / 2 <= k;
            out.append(ok ? "YES" : "NO").append('\n');                        // viz: answer
        }
        System.out.print(out);
    }
}

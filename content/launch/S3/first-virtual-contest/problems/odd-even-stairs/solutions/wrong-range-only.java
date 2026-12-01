import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Contest mistake: checks only that n lies between the lowest (k) and highest (3k)
    // reachable step, and forgets that the reachable steps go up by 2, not by 1.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            long n = Long.parseLong(next()), k = Long.parseLong(next());
            out.append(k <= n && n <= 3 * k ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

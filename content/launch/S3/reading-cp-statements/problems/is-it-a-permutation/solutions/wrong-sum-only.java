import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: "1 + 2 + ... + n = n(n + 1) / 2, so check the sum". The sum is a necessary
    // condition, not a sufficient one: 2 2 2 has sum 6 = 1 + 2 + 3 and prints YES.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            long sum = 0;
            for (int i = 0; i < n; i++) sum += Long.parseLong(next());
            long want = (long) n * (n + 1) / 2;
            out.append(sum == want ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

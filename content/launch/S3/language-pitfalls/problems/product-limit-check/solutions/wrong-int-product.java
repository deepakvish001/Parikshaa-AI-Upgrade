import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: a and b fit in int, so they are read as int. Then long p = a * b multiplies
    // 2 ints in 32 bits, wraps, and only the wrapped value is widened to long.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long L = Long.parseLong(next());
        StringBuilder out = new StringBuilder();
        int yes = 0;
        for (int i = 1; i <= n; i++) {
            int a = Integer.parseInt(next());
            int b = Integer.parseInt(next());
            long p = a * b;
            if (p <= L) {
                yes++;
                out.append("YES\n");
            } else {
                out.append("NO\n");
            }
        }
        out.append(yes).append('\n');
        System.out.print(out);
    }
}

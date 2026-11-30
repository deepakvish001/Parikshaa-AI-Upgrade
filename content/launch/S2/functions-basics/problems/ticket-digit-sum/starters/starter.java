import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the digits of n. Example: digitSum(381) = 3 + 8 + 1 = 12.
    // n can be up to 10^18, so it is a long.
    static int digitSum(long n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int sa = digitSum(a), sb = digitSum(b);
            if (sa > sb) out.append("FIRST\n");
            else if (sa < sb) out.append("SECOND\n");
            else out.append("EQUAL\n");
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

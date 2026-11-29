import java.io.*;
import java.util.*;

public class Main {
    // Return A(m, n) using the three rules:
    //   A(0, n) = n + 1;  A(m, 0) = A(m - 1, 1);  A(m, n) = A(m - 1, A(m, n - 1)).
    static int ackermann(int m, int n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int m = in.nextInt(), n = in.nextInt();
            out.append(ackermann(m, n)).append('\n');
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

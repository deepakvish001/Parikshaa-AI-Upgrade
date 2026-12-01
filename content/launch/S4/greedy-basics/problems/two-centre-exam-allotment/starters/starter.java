import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[2 * n], b = new long[2 * n];   // costs of student i to centre A and to centre B
        for (int i = 0; i < 2 * n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        long total = 0;
        // TODO: send exactly n students to each centre with the least total cost
        System.out.println(total);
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

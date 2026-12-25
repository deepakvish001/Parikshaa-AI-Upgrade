import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static long[] bulbRound(int a, int b, int k) {
        // TODO: your code here
        return new long[] {0, 0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            int a = in.nextInt();
            int b = in.nextInt();
            int k = in.nextInt();
            long[] r = bulbRound(a, b, k);
            System.out.println(r[0] + " " + r[1] + " " + r[2]);
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

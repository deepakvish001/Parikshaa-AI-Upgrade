import java.io.*;
import java.util.*;

public class Main {
    // Bug: multiplies p by b d times without checking, so for big b or d the long wraps around
    // (10^18 times 10^18 is not a long) and the comparison uses garbage.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int d = in.nextInt();
            long p = 1;
            for (int i = 0; i < d; i++) p *= b;
            out.append(a < p ? "ROOT" : (a == p ? "EVEN" : "LEAVES")).append('\n');
        }
        System.out.print(out);
    }
}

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

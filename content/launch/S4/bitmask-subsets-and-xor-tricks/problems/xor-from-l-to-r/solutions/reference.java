import java.io.*;
import java.util.*;

public class Main {
    // f(n) = 0 ^ 1 ^ 2 ^ ... ^ n. It follows a cycle of length 4 in n mod 4.
    static long xorUpto(long n) {
        long m = n % 4;
        long res;
        if (m == 0) res = n;
        else if (m == 1) res = 1;
        else if (m == 2) res = n + 1;
        else res = 0;
        return res;  // viz: upto
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long l = in.nextLong(), r = in.nextLong();  // up to 10^18: long
            // f(l - 1) holds 1 .. l - 1, and XOR cancels them out of f(r). f(0) = 0.
            long ans = xorUpto(r) ^ xorUpto(l - 1);  // viz: answer
            out.append(ans).append('\n');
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

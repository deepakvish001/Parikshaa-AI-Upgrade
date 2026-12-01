import java.io.*;
import java.util.*;

public class Main {
    // Add the binary digits of n to bits, as 0 / 1, using recursion.
    // First the bits of n / 2 (only if n >= 2), then the last bit n % 2: add it AFTER the call.
    // 0 must give "0".
    static void toBinary(long n, StringBuilder bits) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            StringBuilder bits = new StringBuilder();
            toBinary(n, bits);
            out.append(bits).append('\n');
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

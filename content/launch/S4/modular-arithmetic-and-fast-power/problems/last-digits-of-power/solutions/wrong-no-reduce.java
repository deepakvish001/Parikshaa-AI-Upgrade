import java.io.*;
import java.util.*;

// Mistake: starts with base = a instead of base = a % m. For a near 10^18, base * base and
// result * base overflow long and wrap, so the remainders are wrong (sometimes negative).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int k = in.nextInt();
            long m = 1;
            for (int i = 0; i < k; i++) m *= 10;
            long base = a;
            long result = 1;
            long e = b;
            while (e > 0) {
                if (e % 2 == 1) result = result * base % m;
                base = base * base % m;
                e /= 2;
            }
            String s = Long.toString(result % m);
            StringBuilder line = new StringBuilder();
            for (int i = s.length(); i < k; i++) line.append('0');
            out.append(line).append(s).append('\n');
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

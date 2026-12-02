import java.io.*;
import java.util.*;

// Mistake: finds the right split, but prints the first common beat as a * b / gcd(a, b) computed
// in int. For n near 10^9 the product a * b is about 2.5 * 10^17 and wraps around.
public class Main {
    static int gcdInt(int x, int y) {
        while (y != 0) {
            int r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int p = n;
            for (int d = 2; d <= n / d; d++) {
                if (n % d == 0) {
                    p = d;
                    break;
                }
            }
            int a = n / p, b = n - a;
            int beat = a * b / gcdInt(a, b);
            out.append(beat).append(' ').append(a).append(' ').append(b).append('\n');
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

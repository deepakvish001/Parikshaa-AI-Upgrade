import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();

    // Prints every divisor of n in increasing order on one line, with no array.
    static void printDivisors(long n) {
        // Loop 1, going up: every small divisor i (i * i <= n), smallest first.
        long i = 1;
        while (i * i <= n) {
            if (n % i == 0) {
                if (i > 1) out.append(' ');  // 1 is always printed first, with no space before it
                out.append(i);  // viz: up
            }
            i++;
        }
        // Now i * i > n. Step back to the last i with i * i <= n.
        i--;
        // Loop 2, going down: the partner n / i of each small divisor, smallest first.
        while (i >= 1) {
            // Skip the square root: when i * i == n, the partner is i itself, already printed.
            if (n % i == 0 && i * i != n) {
                out.append(' ').append(n / i);  // viz: down
            }
            i--;
        }
        out.append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong();
            printDivisors(n);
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

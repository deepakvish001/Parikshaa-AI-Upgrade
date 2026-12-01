import java.io.*;
import java.util.*;

public class Main {
    // n can be up to 10^12, so everything is long. i * i is at most about 10^12, no overflow.
    static long largestPrimeFactor(long n) {
        long answer = 1;
        // Take out every factor 2 first. After that, n is odd.
        while (n % 2 == 0) {
            answer = 2;  // viz: two
            n /= 2;
        }
        // Now try only odd i. Stop when i * i is bigger than what is left of n.
        for (long i = 3; i * i <= n; i += 2) {
            while (n % i == 0) {
                answer = i;  // viz: factor
                n /= i;
            }
        }
        // Whatever is left and bigger than 1 is a prime, and the biggest one.
        if (n > 1) {
            answer = n;  // viz: leftover
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = largestPrimeFactor(n);
            out.append(answer).append('\n');  // viz: print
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

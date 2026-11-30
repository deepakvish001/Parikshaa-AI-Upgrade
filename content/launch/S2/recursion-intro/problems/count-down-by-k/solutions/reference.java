import java.io.*;
import java.util.*;

public class Main {
    static void countDown(long n, long k, StringBuilder line) {
        // Base case: the tank is empty (0 or less is left), so nothing more is noted.
        if (n <= 0) return;  // viz: base
        // Note this reading on the way down, then trust countDown(n - k) for the rest.
        if (line.length() > 0) line.append(' ');
        line.append(n);  // viz: say
        countDown(n - k, k, line);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), k = in.nextLong();
            StringBuilder line = new StringBuilder();
            countDown(n, k, line);
            out.append(line).append('\n');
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

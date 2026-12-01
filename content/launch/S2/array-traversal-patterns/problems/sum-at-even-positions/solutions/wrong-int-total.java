import java.io.*;
import java.util.*;

public class Main {
    // Wrong: every value fits in an int, so the total is an int too. Once the sum passes
    // 2147483647 (or goes below -2147483648) it wraps around and prints a wrong number.
    static int sumAtEvenPositions(int[] a) {
        int n = a.length;
        int total = 0;
        for (int i = 1; i < n; i += 2) {
            total += a[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(sumAtEvenPositions(a));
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

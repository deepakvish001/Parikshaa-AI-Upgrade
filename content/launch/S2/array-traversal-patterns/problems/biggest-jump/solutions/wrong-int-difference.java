import java.io.*;
import java.util.*;

public class Main {
    // Wrong: every position fits in an int, so the whole solution uses int. But a jump from
    // -2000000000 to 2000000000 is 4000000000, which wraps around in an int and gives a wrong size.
    static int biggestJump(int[] a) {
        int n = a.length;
        int best = 0;
        for (int i = 1; i < n; i++) {
            int d = Math.abs(a[i] - a[i - 1]);
            if (d > best) {
                best = d;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(biggestJump(a));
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

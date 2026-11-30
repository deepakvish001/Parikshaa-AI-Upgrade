import java.io.*;
import java.util.*;

public class Main {
    // Wrong: guesses that 1000 boxes are enough. The 1001st number goes to a[1000],
    // which is not a box of the array, so Java throws ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] a = new long[1000];
        int k = 0;
        while (true) {
            long x = in.nextLong();
            if (x == 0) break;
            a[k] = x;
            k++;
        }
        StringBuilder out = new StringBuilder();
        out.append(k).append('\n');
        for (int i = k - 1; i >= 0; i--) {
            out.append(a[i]);
            if (i > 0) out.append(' ');
        }
        System.out.println(out);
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

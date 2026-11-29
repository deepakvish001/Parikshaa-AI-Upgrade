import java.io.*;
import java.util.*;

public class Main {
    // A new array: every even value in its old order, then every odd value in its old order.
    // x % 2 != 0 means odd, also for negative x (in Java -3 % 2 is -1, not 1).
    static int[] evensFirst(int[] a) {
        int n = a.length;
        int[] b = new int[n];
        int j = 0;
        for (int x : a) {
            if (x % 2 == 0) {
                b[j] = x;  // viz: even
                j++;
            }
        }
        for (int x : a) {
            if (x % 2 != 0) {
                b[j] = x;  // viz: odd
                j++;
            }
        }
        return b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] b = evensFirst(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(b[i]);
        }
        out.append('\n');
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

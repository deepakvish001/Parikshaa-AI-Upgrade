import java.io.*;
import java.util.*;

public class Main {
    // Wrong: looks for the first value bigger than x, shifts and puts x there. But when x is
    // bigger than every value, no such value exists, the loop ends, and x is never written:
    // the free box at the end keeps its 0.
    static int insertInSorted(int[] a, int size, int x) {
        for (int p = 0; p < size; p++) {
            if (a[p] > x) {
                for (int i = size; i > p; i--) a[i] = a[i - 1];
                a[p] = x;
                return p;
            }
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] a = new int[n + 1];  // one free box at the end
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int p = insertInSorted(a, n, x);
        StringBuilder out = new StringBuilder();
        out.append(p + 1).append('\n');
        for (int i = 0; i <= n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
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

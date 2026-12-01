import java.io.*;
import java.util.*;

public class Main {
    // Wrong: when it finds a 0, it swaps it with the last box that is not yet "done". Every
    // zero does reach the end, but the value pulled forward from the end jumps over the
    // others, so the order of the non-zero counts changes.
    static void moveZerosToEnd(int[] a) {
        int last = a.length - 1;
        int i = 0;
        while (i < last) {
            if (a[i] == 0) {
                int tmp = a[i];
                a[i] = a[last];
                a[last] = tmp;
                last--;
            } else {
                i++;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        moveZerosToEnd(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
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

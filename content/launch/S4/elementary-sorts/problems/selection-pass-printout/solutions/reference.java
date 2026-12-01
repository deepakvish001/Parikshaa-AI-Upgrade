import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        // Pass i (0-based) puts the lightest jar of places i .. n - 1 at place i. n - 1 passes in all.
        for (int i = 0; i < n - 1; i++) {
            int m = i;
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[m]) m = j;  // strictly lighter: on a tie the leftmost lightest stays chosen
            }
            int t = a[i]; a[i] = a[m]; a[m] = t;  // viz: pick
            for (int k = 0; k < n; k++) {
                if (k > 0) out.append(' ');
                out.append(a[k]);
            }
            out.append('\n');  // viz: line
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

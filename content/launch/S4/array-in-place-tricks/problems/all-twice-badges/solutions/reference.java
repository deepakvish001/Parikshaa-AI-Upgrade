import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Card v owns index v - 1. The first scan of v makes a[v - 1] negative. A later scan that
        // finds a[v - 1] already negative is the second scan of v. Read every card with Math.abs.
        int[] twice = new int[n / 2 + 1];
        int k = 0;
        for (int i = 0; i < n; i++) {
            int v = Math.abs(a[i]);
            if (a[v - 1] < 0) {
                twice[k++] = v;  // viz: twice
            } else {
                a[v - 1] = -a[v - 1];  // viz: mark
            }
        }
        // The repeats were found in scan order; the answer wants increasing order.
        Arrays.sort(twice, 0, k);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < k; j++) {
            if (j > 0) out.append(' ');
            out.append(twice[j]);
        }
        if (k == 0) out.append("NONE");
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

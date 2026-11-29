import java.io.*;
import java.util.*;

public class Main {
    // Return a new array with the last k values of a, in their original order.
    static int[] lastK(int[] a, int k) {
        int n = a.length;
        int[] r = new int[k];
        // TODO: your code here
        return r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] r = lastK(a, k);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < k; j++) {
            if (j > 0) out.append(' ');
            out.append(r[j]);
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

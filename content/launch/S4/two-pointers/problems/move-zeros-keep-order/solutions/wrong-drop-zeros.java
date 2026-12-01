import java.io.*;
import java.util.*;

// Mistake: copies the boxes to the front and prints only them. The empty slots are dropped
// instead of moved to the end, so the row is shorter than n whenever there is a 0.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int w = 0;
        long lifted = 0;
        for (int r = 0; r < n; r++) {
            if (a[r] != 0) {
                if (r != w) lifted++;
                a[w++] = a[r];
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < w; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n').append(lifted).append('\n');
        System.out.print(out);
    }
}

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

import java.io.*;
import java.util.*;

public class Main {
    // Copy every reading we keep to box w, the next free box at the front. Returns how many were kept.
    static int cleanList(int[] a, int n) {
        int w = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] < 0) {
                continue;  // viz: skip
            }
            a[w] = a[i];  // viz: keep
            w++;
        }
        return w;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int w = cleanList(a, n);
        StringBuilder out = new StringBuilder();
        out.append(w).append('\n');
        for (int i = 0; i < w; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

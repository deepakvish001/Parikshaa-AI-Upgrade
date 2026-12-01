import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the write walk is right, but it returns a.length, the OLD length. main then prints
    // n and all n boxes, so the stale values left behind the write index are printed too.
    static int removeAll(int[] a, int x) {
        int write = 0;
        for (int read = 0; read < a.length; read++) {
            if (a[read] != x) {
                a[write] = a[read];
                write++;
            }
        }
        return a.length;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int m = removeAll(a, x);
        StringBuilder out = new StringBuilder();
        out.append(m).append('\n');
        for (int i = 0; i < m; i++) {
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

import java.io.*;
import java.util.*;

public class Main {
    // read walks over every box; write is the next box for a value we keep.
    // Kept values are copied forward in order, then the tail is filled with zeros.
    static void moveZerosToEnd(int[] a) {
        int n = a.length;
        int write = 0;
        for (int read = 0; read < n; read++) {
            if (a[read] != 0) {
                a[write] = a[read];  // viz: keep
                write++;
            }
        }
        for (int i = write; i < n; i++) {
            a[i] = 0;  // viz: fill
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

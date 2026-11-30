import java.io.*;
import java.util.*;

public class Main {
    // a holds size heights and has one free box at the end (a.length == size + 1).
    // Put x so that it becomes the p-th pot (p counts from 1), shifting the rest one box right.
    // Change the boxes of a itself: main prints all size + 1 boxes.
    static void insertAt(int[] a, int size, int p, int x) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int p = in.nextInt();
        int x = in.nextInt();
        insertAt(a, n, p, x);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i <= n; i++) {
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

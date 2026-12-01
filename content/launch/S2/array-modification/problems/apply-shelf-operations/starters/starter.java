import java.io.*;
import java.util.*;

public class Main {
    // Put x so that it becomes value number p (p counts from 1). Shift the values from
    // the end to make a hole, then return the new size.
    static int insertAt(int[] a, int size, int p, int x) {
        // TODO: your code here
        return size;
    }

    // Remove value number p (p counts from 1). Shift the values after it one box left,
    // then return the new size.
    static int deleteAt(int[] a, int size, int p) {
        // TODO: your code here
        return size;
    }

    // Reverse only the boxes in use: a[0] to a[size - 1].
    static void reverseShelf(int[] a, int size) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n + q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int size = n;
        int p = 0, x = 0;
        for (int t = 0; t < q; t++) {
            String op = in.next();
            if (op.equals("I")) {
                p = in.nextInt();
                x = in.nextInt();
                size = insertAt(a, size, p, x);
            } else if (op.equals("D")) {
                p = in.nextInt();
                size = deleteAt(a, size, p);
            } else {
                reverseShelf(a, size);
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < size; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.next() / in.nextInt() / in.nextLong().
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

import java.io.*;
import java.util.*;

public class Main {
    // Put x so that it becomes value number p (1-based). Shift from the end to make a hole.
    static int insertAt(int[] a, int size, int p, int x) {
        for (int i = size; i > p - 1; i--) a[i] = a[i - 1];
        a[p - 1] = x;
        return size + 1;
    }

    // Remove value number p (1-based). Shift the values after it one box to the left.
    static int deleteAt(int[] a, int size, int p) {
        for (int i = p - 1; i < size - 1; i++) a[i] = a[i + 1];
        return size - 1;
    }

    // Reverse only the boxes in use: a[0..size - 1].
    static void reverseShelf(int[] a, int size) {
        int left = 0, right = size - 1;
        while (left < right) {
            int t = a[left]; a[left] = a[right]; a[right] = t;
            left++;
            right--;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n + q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int size = n;  // viz: start
        int p = 0, x = 0;
        for (int t = 0; t < q; t++) {
            String op = in.next();
            if (op.equals("I")) {
                p = in.nextInt();
                x = in.nextInt();
                size = insertAt(a, size, p, x);  // viz: insert
            } else if (op.equals("D")) {
                p = in.nextInt();
                size = deleteAt(a, size, p);  // viz: delete
            } else {
                reverseShelf(a, size);  // viz: reverse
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

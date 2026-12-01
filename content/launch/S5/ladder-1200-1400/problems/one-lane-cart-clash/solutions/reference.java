import java.io.*;
import java.util.*;

public class Main {
    static int[] cartsLeft(int[] carts) {
        // st holds the carts that are safe so far, in road order (west to east).
        int[] st = new int[carts.length];
        int size = 0;
        for (int v : carts) {
            boolean alive = true;
            // Only a west-moving cart (v < 0) can meet carts already on the stack,
            // and only those that move east (top > 0).
            while (alive && v < 0 && size > 0 && st[size - 1] > 0) {
                int top = st[size - 1];
                if (top < -v) {
                    size--;  // viz: east-out
                } else if (top == -v) {
                    size--;
                    alive = false;  // viz: both-out
                } else {
                    alive = false;  // viz: west-out
                }
            }
            if (alive) st[size++] = v;  // viz: push
        }
        return Arrays.copyOf(st, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] carts = new int[n];
        for (int i = 0; i < n; i++) carts[i] = in.nextInt();
        int[] left = cartsLeft(carts);
        StringBuilder out = new StringBuilder();
        out.append(left.length).append('\n');
        for (int i = 0; i < left.length; i++) {
            if (i > 0) out.append(' ');
            out.append(left[i]);
        }
        if (left.length > 0) out.append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1.
    static class BookCursor {
        final int[] value, left, right;
        // TODO: your helpers here
        BookCursor(int[] value, int[] left, int[] right) {
            this.value = value;
            this.left = left;
            this.right = right;
            // TODO: your code here
        }
        boolean hasNext() {
            // TODO: your code here
            return false;
        }
        int next() {
            // TODO: your code here
            return -1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] value = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            value[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        BookCursor cursor = new BookCursor(value, left, right);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("h")) out.append(cursor.hasNext() ? 1 : 0).append('\n');
            else out.append(cursor.next()).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

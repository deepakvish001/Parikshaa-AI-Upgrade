import java.io.*;
import java.util.*;

public class Main {
    static long[] prod = new long[100005];
    static int size = 1;

    // Note one throw with x points.
    static void add(int x) {
        prod[0] = 1;
        if (x == 0) {
            size = 1;  // viz: zero
        } else {
            prod[size] = prod[size - 1] * x;  // viz: add
            size++;
        }
    }

    // Return the product of the last k points.
    static long lastProduct(int k) {
        long answer = 0;
        if (k < size) answer = prod[size - 1] / prod[size - 1 - k];
        return answer;  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int v = in.nextInt();
            if (op.equals("+")) add(v);
            else out.append(lastProduct(v)).append('\n');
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

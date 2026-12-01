import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        ArrayDeque<Integer> neg = new ArrayDeque<>();  // 0-based indices of the losses, oldest first
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (a[i] < 0) {
                neg.addLast(i);  // viz: push
            }
            if (i >= k - 1) {
                // The window that ends at i is i - k + 1 .. i. Drop the losses that are left of it.
                while (!neg.isEmpty() && neg.peekFirst() < i - k + 1) {
                    neg.pollFirst();  // viz: drop
                }
                long first = neg.isEmpty() ? 0 : a[neg.peekFirst()];  // viz: emit
                if (i > k - 1) out.append(' ');
                out.append(first);
            }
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

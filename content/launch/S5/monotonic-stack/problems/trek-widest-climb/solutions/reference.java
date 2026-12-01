import java.io.*;
import java.util.*;

public class Main {
    // A climb is i < j with a[i] <= a[j]. Only a checkpoint lower than every checkpoint before it can be
    // the best start, so the stack keeps those: values strictly falling from bottom to top.
    static int widestClimb(int[] a) {
        int n = a.length;
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            if (top == 0 || a[i] < a[st[top - 1]]) {
                st[top++] = i;  // viz: start
            }
        }
        int best = 0;
        // Walk the ends from the right. A start popped by end j is done: any later end is to the left of j.
        for (int j = n - 1; j >= 0; j--) {
            while (top > 0 && a[st[top - 1]] <= a[j]) {
                best = Math.max(best, j - st[top - 1]);
                top--;  // viz: pair
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(widestClimb(a)).append('\n');
        }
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

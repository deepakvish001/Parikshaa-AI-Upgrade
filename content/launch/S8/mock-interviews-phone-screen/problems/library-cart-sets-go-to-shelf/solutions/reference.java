import java.io.*;
import java.util.*;

public class Main {
    // need[s] for s = 1..m. Return the series left on the cart, bottom first.
    static int[] leftOnCart(int n, int m, int[] need, int[] book) {
        int[] series = new int[n];
        int[] together = new int[n];
        int top = 0;
        for (int s : book) {
            if (top > 0 && series[top - 1] == s) {
                together[top - 1]++;  // viz: more
            } else {
                series[top] = s;
                together[top++] = 1;  // viz: put
            }
            if (together[top - 1] == need[s]) {
                top--;  // viz: lift
            }
        }
        int total = 0;
        for (int i = 0; i < top; i++) total += together[i];
        int[] left = new int[total];
        int at = 0;
        for (int i = 0; i < top; i++)
            for (int j = 0; j < together[i]; j++) left[at++] = series[i];
        return left;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] need = new int[m + 1];
        for (int s = 1; s <= m; s++) need[s] = in.nextInt();
        int[] book = new int[n];
        for (int i = 0; i < n; i++) book[i] = in.nextInt();
        int[] left = leftOnCart(n, m, need, book);
        System.out.println(left.length);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < left.length; i++) out.append(i > 0 ? " " : "").append(left[i]);
        if (left.length > 0) System.out.println(out);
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

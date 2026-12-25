import java.io.*;
import java.util.*;

public class Main {
    // Return the total refund for a purchase on each day.
    static int[] refunds(int k, int[] price) {
        int n = price.length;
        int[] last = price.clone();
        int[] result = new int[n];
        int[] st = new int[n];
        int top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && price[st[top - 1]] >= price[i]) {
                top--;  // viz: pop
            }
            if (top > 0 && st[top - 1] - i <= k) {
                last[i] = last[st[top - 1]];  // viz: take
            }
            result[i] = price[i] - last[i];
            st[top++] = i;  // viz: push
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] price = new int[n];
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : refunds(k, price)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

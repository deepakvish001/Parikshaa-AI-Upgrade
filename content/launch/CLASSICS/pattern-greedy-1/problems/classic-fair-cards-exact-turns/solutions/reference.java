import java.io.*;
import java.util.*;

public class Main {
    // values holds the n numbers on the cards. Return the largest total.
    static long bestTotal(int n, int k, int[] values) {
        Arrays.sort(values);
        long total = 0;
        int smallest = 1000000000;
        for (int i = 0; i < n; i++) {
            int value = values[i];
            if (value < 0 && k > 0) {
                value = -value;
                k--;
            }
            total += value;  // viz: card
            smallest = Math.min(smallest, Math.abs(value));
        }
        if (k % 2 == 1) total -= 2L * smallest;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        System.out.println(bestTotal(n, k, values));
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

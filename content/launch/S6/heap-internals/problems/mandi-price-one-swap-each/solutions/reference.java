import java.io.*;
import java.util.*;

public class Main {
    // price[0] is spot 1. Change the array and return the number of swaps.
    static int oneRound(int[] price) {
        int n = price.length, swaps = 0;
        for (int i = n / 2 - 1; i >= 0; i--) {
            int c = 2 * i + 1;  // viz: look
            if (c + 1 < n && price[c + 1] < price[c]) c++;
            if (price[c] < price[i]) {
                int held = price[i]; price[i] = price[c]; price[c] = held;  // viz: swap
                swaps++;
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] price = new int[in.nextInt()];
        for (int i = 0; i < price.length; i++) price[i] = in.nextInt();
        System.out.println(oneRound(price));
        StringBuilder out = new StringBuilder();
        for (int v : price) out.append(v).append(' ');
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Dish i (i = 0 .. n - 1) is bit i of an order code.
        String[] name = new String[n];
        int[] price = new int[n];
        for (int i = 0; i < n; i++) {
            name[i] = in.next();
            price[i] = in.nextInt();
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int m = in.nextInt();
            StringBuilder line = new StringBuilder();
            int total = 0;  // viz: order
            for (int i = 0; i < n; i++) {
                if (((m >> i) & 1) == 1) {  // bit i is 1: dish i is in the order
                    line.append(name[i]).append(' ');
                    total += price[i];  // viz: pick
                }
            }
            if (line.length() == 0) line.append("none ");  // the code 0 has no dish
            // At most 20 * 10^5 = 2 * 10^6, so an int is enough.
            out.append(line).append(total).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt().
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

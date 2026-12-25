import java.io.*;
import java.util.*;

public class Main {
    // T is tea, C is coffee, S is a samosa. Count the stretches with teas - coffees >= k.
    static long teaStretches(String sales, int k) {
        int n = sales.length();
        int shift = 2 * n + 1;
        int[] seen = new int[3 * n + 3];
        seen[shift] = 1;
        long low = k == 0 ? 1 : 0, total = 0;
        int lead = 0;
        for (int i = 0; i < n; i++) {
            char order = sales.charAt(i);
            if (order == 'T') {
                lead++;
                low += seen[lead - k + shift];
            } else if (order == 'C') {
                low -= seen[lead - k + shift];
                lead--;
            }
            total += low;  // viz: order
            seen[lead + shift]++;
            if (k == 0) low++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String sales = in.next();
        System.out.println(teaStretches(sales, k));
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

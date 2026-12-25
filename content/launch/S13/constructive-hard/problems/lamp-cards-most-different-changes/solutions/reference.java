import java.io.*;
import java.util.*;

public class Main {
    // Return the line of all 2^k cards.
    static int[] cardOrder(int k, int a, int b) {
        int total = 1 << k;
        int rule = total + 1;
        while (true) {
            int x = 1, steps = 0;
            do {
                x *= 2;
                if (x >= total) x ^= rule;
                steps++;
            } while (x > 1 && steps < total);
            if (x == 1 && steps == total - 1) break;
            rule += 2;
        }
        int[] line = new int[total];
        line[0] = a;
        int x = a ^ b;
        for (int i = 1; i < total; i++) {
            x *= 2;
            if (x >= total) x ^= rule;
            line[i] = x ^ a;  // viz: card
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int card : cardOrder(k, a, b)) out.append(out.length() > 0 ? " " : "").append(card);
        System.out.println(out);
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

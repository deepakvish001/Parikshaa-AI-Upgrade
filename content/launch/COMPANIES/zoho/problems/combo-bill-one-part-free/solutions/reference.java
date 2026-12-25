import java.io.*;
import java.util.*;

public class Main {
    static long billTotal(String slip) {
        int n = slip.length();
        long[] sums = new long[n + 1], cheaps = new long[n + 1], ks = new long[n + 1];
        int[] counts = new int[n + 1];
        int top = 0, parts = 0;
        long total = 0, cheap = Long.MAX_VALUE, k = 1, number = 0;
        for (int i = 0; i <= n; i++) {
            char ch = i < n ? slip.charAt(i) : '+';
            if (ch >= '0' && ch <= '9') {
                number = number * 10 + (ch - '0');
            } else if (ch == '*') {
                k = number;
                number = 0;
            } else if (ch == '(') {
                sums[top] = total;
                counts[top] = parts;
                cheaps[top] = cheap;
                ks[top++] = k;
                total = 0;
                parts = 0;
                cheap = Long.MAX_VALUE;
                k = 1;
            } else {
                if (number > 0) {
                    total += k * number; cheap = Math.min(cheap, k * number); parts++;  // viz: add
                    k = 1;
                    number = 0;
                }
                if (ch == ')') {
                    long price = parts >= 3 ? total - cheap : total;
                    top--;
                    long part = ks[top] * price;
                    total = sums[top] + part; cheap = Math.min(cheaps[top], part); parts = counts[top] + 1;  // viz: close
                    k = 1;
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(billTotal(in.next()));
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

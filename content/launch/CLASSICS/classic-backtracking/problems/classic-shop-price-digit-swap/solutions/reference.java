import java.io.*;
import java.util.*;

public class Main {
    // price is a string of digits. Return the largest string after at most one swap.
    static String bestPrice(String price) {
        char[] d = price.toCharArray();
        int best = d.length - 1, left = -1, right = -1;
        for (int i = d.length - 1; i >= 0; i--) {
            if (d[i] > d[best]) {  // viz: look
                best = i;
            } else if (d[i] < d[best]) {
                left = i;
                right = best;
            }
        }
        if (left >= 0) {
            char t = d[left];
            d[left] = d[right];
            d[right] = t;
        }
        return new String(d);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String price = in.next();
        System.out.println(bestPrice(price));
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

import java.io.*;
import java.util.*;

public class Main {
    static String tokenNumber(int b, int d, long k) {
        int[] works = new int[b - 1];
        for (int x = 0, at = 0; x < b; x++)
            if (x != d) works[at++] = x;
        StringBuilder digits = new StringBuilder();
        while (k > 0) {
            if (d == 0) k--;
            digits.append(works[(int) (k % (b - 1))]);  // viz: digit
            k /= b - 1;
        }
        return digits.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int b = in.nextInt(), d = in.nextInt();
        long k = in.nextLong();
        System.out.println(tokenNumber(b, d, k));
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // cnt.get(x) = how many earlier students wear number x.
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
        long pairs = 0;  // up to n * (n - 1) / 2, about 2 * 10^10: needs 64 bits
        for (int j = 0; j < n; j++) {
            long x = a[j];
            Integer c = cnt.get(x);
            if (c == null) {
                cnt.put(x, 1);  // viz: new
            } else {
                // Count first: student j clashes with each earlier student, then add.
                pairs += c;
                cnt.put(x, c + 1);  // viz: repeat
            }
        }
        System.out.println(pairs);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

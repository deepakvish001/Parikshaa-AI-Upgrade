import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // odd[i] = weight on odd places among boxes 1..i, even[i] = the same for even places.
        long[] odd = new long[n + 1], even = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long x = in.nextLong();
            odd[i] = odd[i - 1] + (i % 2 == 1 ? x : 0);
            even[i] = even[i - 1] + (i % 2 == 0 ? x : 0);   // viz: pre
        }
        int count = 0;
        for (int i = 1; i <= n; i++) {
            // Boxes before i keep their places. Boxes after i move 1 place left, so odd and even swap.
            long newOdd = odd[i - 1] + (even[n] - even[i]);
            long newEven = even[i - 1] + (odd[n] - odd[i]);   // viz: check
            if (newOdd == newEven) {
                count++;   // viz: fair
            }
        }
        System.out.println(count);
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

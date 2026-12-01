import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        Arrays.sort(w);
        // l is the lightest person still on the ghat, r the heaviest. The heaviest always gets a boat
        // now; the lightest joins if the 2 fit together.
        int l = 0, r = n - 1;
        long boats = 0;
        while (l <= r) {
            if (l < r && w[l] + w[r] <= cap) {
                boats++;  // viz: pair
                l++;
                r--;
            } else {
                boats++;  // viz: alone
                r--;
            }
        }
        System.out.println(boats);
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

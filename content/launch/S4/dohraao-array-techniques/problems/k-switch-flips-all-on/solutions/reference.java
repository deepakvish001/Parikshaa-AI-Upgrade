import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        // stop[j] = 1 when a press that started at j - k stops covering lamps at lamp j
        int[] stop = new int[n + 1];
        int cur = 0;          // parity of the presses that cover lamp i: 1 means lamp i is flipped
        long presses = 0;
        for (int i = 0; i < n; i++) {
            cur ^= stop[i];
            int now = (s.charAt(i) - '0') ^ cur;   // viz: look
            if (now == 0) {
                if (i + k > n) {
                    presses = -1;
                    break;
                }
                presses++;
                cur ^= 1;
                stop[i + k] ^= 1;   // viz: press
            }
        }
        System.out.println(presses);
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

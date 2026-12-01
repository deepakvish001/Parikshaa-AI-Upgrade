import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        // The window is days l..r (0-based). zeros counts the absent days inside it; each one needs
        // 1 change, so the window is fine while zeros <= k.
        int best = 0, zeros = 0, l = 0;
        for (int r = 0; r < n; r++) {
            if (s.charAt(r) == '0') zeros++;  // grow: day r joins on the right
            while (zeros > k) {  // too many absent days: the leftmost day leaves
                if (s.charAt(l) == '0') zeros--;
                l++;  // viz: shrink
            }
            if (r - l + 1 > best) {
                best = r - l + 1;  // viz: better
            }
        }
        System.out.println(best);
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

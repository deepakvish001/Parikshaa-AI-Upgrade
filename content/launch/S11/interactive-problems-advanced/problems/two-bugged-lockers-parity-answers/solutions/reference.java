import java.io.*;
import java.util.*;

public class Main {
    static int[] hidden = new int[2];
    static int used = 0, limit = 0;

    static int ask(int l, int r, int bit) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int odd = 0;
        for (int x : hidden)
            if (l <= x && x <= r && (bit < 0 || (x >> bit & 1) == 1)) odd ^= 1;
        return odd;
    }

    static int[] findPair(int n) {
        int differ = 0;
        for (int bit = 0; (n >> bit) > 0; bit++) {
            if (ask(1, n, bit) == 1) differ |= 1 << bit;  // viz: bit
        }
        int lowBit = Integer.numberOfTrailingZeros(differ);
        int lo = 1, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ask(1, mid, lowBit) == 1) hi = mid;  // viz: cut
            else lo = mid + 1;
        }
        int other = lo ^ differ;
        return new int[] {Math.min(lo, other), Math.max(lo, other)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt();
            hidden[0] = in.nextInt();
            hidden[1] = in.nextInt();
            used = 0;
            limit = 2 * (32 - Integer.numberOfLeadingZeros(n));
            int[] answer = findPair(n);
            System.out.println(answer[0] + " " + answer[1]);
        }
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

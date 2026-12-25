import java.io.*;
import java.util.*;

public class Main {
    // pins.charAt(i) is 'U' or 'D', clockwise on a circle. Return the fewest taps, or -1.
    static int fewestTaps(int n, int k, String pins) {
        if (k == 2) {
            if (n % 2 == 1) return -1;
            int off = 0;
            for (int i = 0; i < n; i++) if ((pins.charAt(i) == 'U') != (i % 2 == 0)) off++;
            return Math.min(off, n - off);
        }
        int start = -1;
        for (int i = 0; i < n; i++) {
            if (pins.charAt(i) != pins.charAt((i + n - 1) % n)) {
                start = i;
                break;
            }
        }
        if (start < 0) return (n + k - 1) / k;
        int taps = 0, length = 0;
        for (int step = 0; step < n; step++) {
            int i = (start + step) % n;
            length++;
            if (pins.charAt((i + 1) % n) != pins.charAt(i)) {
                taps += length / k;  // viz: block
                length = 0;
            }
        }
        return taps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        System.out.println(fewestTaps(n, k, in.next()));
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

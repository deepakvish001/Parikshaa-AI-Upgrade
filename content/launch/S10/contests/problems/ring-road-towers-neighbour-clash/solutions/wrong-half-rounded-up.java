import java.io.*;
import java.util.*;

public class Main {
    // c[i] is the channel of tower i + 1; the last tower is next to the first.
    static int minRetunes(int[] c) {
        int n = c.length;
        int start = -1;
        for (int i = 0; i < n; i++) {
            if (c[i] != c[(i + n - 1) % n]) {
                start = i;
                break;
            }
        }
        if (start < 0) return n == 1 ? 0 : (n + 1) / 2;
        int total = 0, length = 0;
        for (int k = 0; k < n; k++) {
            int i = (start + k) % n;
            length++;
            if (c[(i + 1) % n] != c[i]) {  // viz: look
                total += length > 1 ? (length + 1) / 2 : 0;
                length = 0;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(minRetunes(c));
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

import java.io.*;
import java.util.*;

public class Main {
    // Turn a by k steps, to the left if d == 'L' and to the right if d == 'R', in place.
    // k can be as big as 10^18, so it is a long. Change the boxes of a itself.
    static void rotateHuge(int[] a, long k, char d) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            char d = in.next().charAt(0);
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            rotateHuge(a, k, d);
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(a[i]);
            }
            out.append('\n');
        }
        System.out.print(out);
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

import java.io.*;
import java.util.*;

public class Main {
    // a[i] volunteers and b[i] shirts of size i + 1. Return the most who get a shirt.
    static long mostDressed(int k, int[] a, int[] b) {
        long total = 0;
        int waiting = 0;
        for (int i = 0; i < k; i++) {
            int older = Math.min(waiting, b[i]);
            int own = Math.min(a[i], b[i] - older);
            total += older + own;
            waiting = a[i] - own;  // viz: size
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] a = new int[k], b = new int[k];
        for (int i = 0; i < k; i++) a[i] = in.nextInt();
        for (int i = 0; i < k; i++) b[i] = in.nextInt();
        System.out.println(mostDressed(k, a, b));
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

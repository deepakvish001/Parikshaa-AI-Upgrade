import java.io.*;
import java.util.*;

public class Main {
    // The first box is always box 0.
    static int firstMark(int[] a) {
        return a[0];  // viz: first
    }

    // An array of size n has boxes 0..n - 1, so the last box is n - 1.
    static int lastMark(int[] a) {
        int n = a.length;
        return a[n - 1];  // viz: last
    }

    // (n - 1) / 2: the exact middle for odd n, the left one of the two middle boxes for even n.
    static int middleMark(int[] a) {
        int n = a.length;
        int mid = (n - 1) / 2;
        return a[mid];  // viz: middle
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(firstMark(a)).append(' ').append(lastMark(a)).append(' ').append(middleMark(a)).append('\n');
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

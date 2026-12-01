import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while i <= n. When n is even, i reaches n, and box n does not
    // exist, so Java throws ArrayIndexOutOfBoundsException. (For odd n it jumps past n and works.)
    static int[] oddSeats(int[] a) {
        int n = a.length;
        int[] res = new int[(n + 1) / 2];
        int j = 0;
        for (int i = 0; i <= n; i += 2) {
            res[j] = a[i];
            j++;
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] res = oddSeats(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        System.out.println(out);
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

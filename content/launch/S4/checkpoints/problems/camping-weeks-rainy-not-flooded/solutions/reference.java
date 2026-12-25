import java.io.*;
import java.util.*;

public class Main {
    static int goodStretches(int n, int k, int w, int s, int[] a) {
        int total = 0, wet = 0, good = 0;
        for (int i = 0; i < n; i++) {
            total += a[i];  // viz: day
            if (a[i] > 0) wet++;
            if (i >= k) {
                total -= a[i - k];
                if (a[i - k] > 0) wet--;
            }
            if (i >= k - 1 && wet >= w && total <= s) good++;
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), w = in.nextInt(), s = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(goodStretches(n, k, w, s, a));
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

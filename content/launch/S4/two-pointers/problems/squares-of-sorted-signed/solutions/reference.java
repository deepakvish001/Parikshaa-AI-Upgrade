import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // A change can be 10^9 in size, so its square is up to 10^18: long.
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // The largest square is at one of the 2 ends. Fill res from the back with the larger end square.
        long[] res = new long[n];
        int l = 0, r = n - 1;
        for (int k = n - 1; k >= 0; k--) {
            if (Math.abs(a[l]) > Math.abs(a[r])) {
                res[k] = a[l] * a[l];  // viz: take-left
                l++;
            } else {
                res[k] = a[r] * a[r];  // viz: take-right
                r--;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(res[k]);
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

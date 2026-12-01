import java.io.*;
import java.util.*;

public class Main {
    // Seats 1, 3, 5, ... are boxes 0, 2, 4, ...: start at box 0 and jump by 2.
    // A row of n seats has (n + 1) / 2 odd seats.
    static int[] oddSeats(int[] a) {
        int n = a.length;
        int[] res = new int[(n + 1) / 2];
        int j = 0;
        for (int i = 0; i < n; i += 2) {
            res[j] = a[i];  // viz: pick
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

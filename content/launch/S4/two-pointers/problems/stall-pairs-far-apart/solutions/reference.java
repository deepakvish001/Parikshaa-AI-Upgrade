import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        for (int t = 0; t < n; t++) x[t] = in.nextLong();
        Arrays.sort(x);
        int h = n / 2;
        // i walks the left half x[0..h-1] (the next unpaired small stall),
        // j walks the right half x[n-h..n-1]; each right stall either takes stall i or is skipped
        int i = 0;
        int skipped = 0;
        for (int j = n - h; j < n; j++) {
            if (i < h && x[j] - x[i] >= d) {
                i++;   // viz: pair
            } else {
                skipped++;   // viz: skip
            }
        }
        System.out.println(i);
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

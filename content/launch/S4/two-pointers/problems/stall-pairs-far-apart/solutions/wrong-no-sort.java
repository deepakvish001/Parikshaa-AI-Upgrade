import java.io.*;
import java.util.*;

public class Main {
    // Bug: runs the half-and-half 2-pointer walk on the stalls in input order, without sorting
    // them first. The left half and the right half of the INPUT are not the small and large stalls.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        for (int t = 0; t < n; t++) x[t] = in.nextLong();
        int h = n / 2;
        int i = 0;
        for (int j = n - h; j < n; j++) {
            if (i < h && x[j] - x[i] >= d) i++;
        }
        System.out.println(i);
    }
}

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

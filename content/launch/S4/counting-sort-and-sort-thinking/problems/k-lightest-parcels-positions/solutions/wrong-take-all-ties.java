import java.io.*;
import java.util.*;

public class Main {
    // Bug: finds the weight t of the k-th lightest parcel and loads every parcel with weight <= t.
    // When several parcels weigh t, that loads more than k parcels.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] s = w.clone();
        Arrays.sort(s);
        long t = s[k - 1];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (w[i] <= t) {
                if (out.length() > 0) out.append(' ');
                out.append(i + 1);
            }
        }
        System.out.println(out);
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

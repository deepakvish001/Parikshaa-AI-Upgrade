import java.io.*;
import java.util.*;

public class Main {
    // Bug: sorts the groups by count descending and then by code descending too, so on an equal
    // count the larger code comes first.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        final long B = 1000000001L;
        long[] groups = new long[n];
        int g = 0;
        for (int i = 0; i < n;) {
            int j = i;
            while (j < n && a[j] == a[i]) j++;
            groups[g++] = (long) (j - i) * B + a[i];
            i = j;
        }
        long[] s = Arrays.copyOf(groups, g);
        Arrays.sort(s);
        StringBuilder out = new StringBuilder();
        for (int t = g - 1; t >= 0; t--) {
            int c = (int) (s[t] / B);
            long v = s[t] % B;
            for (int r = 0; r < c; r++) {
                if (out.length() > 0) out.append(' ');
                out.append(v);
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

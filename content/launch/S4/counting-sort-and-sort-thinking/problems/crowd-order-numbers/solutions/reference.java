import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        // After sorting, equal codes stand together. Each run of equal codes is 1 group.
        // A group is encoded in 1 long as (n - count) * B + code with B > every code, so sorting the
        // longs puts more slips first, and on an equal count the smaller code first.
        final long B = 1000000001L;
        long[] groups = new long[n];
        int g = 0;
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && a[j] == a[i]) j++;
            groups[g++] = (long) (n - (j - i)) * B + a[i];   // viz: run
            i = j;
        }
        long[] sortedGroups = Arrays.copyOf(groups, g);
        Arrays.sort(sortedGroups);
        StringBuilder out = new StringBuilder();
        for (long code : sortedGroups) {
            int c = n - (int) (code / B);   // viz: emit
            long v = code % B;
            for (int t = 0; t < c; t++) {
                if (out.length() > 0) out.append(' ');
                out.append(v);
            }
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

import java.io.*;
import java.util.*;

public class Main {
    // Bug: moves the pointer of the LATER bus instead of the earlier one. The later bus could still
    // be the closest partner of a bus that comes after the earlier one, and it is thrown away.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        int i = 0, j = 0;
        long best = Math.abs(a[0] - b[0]);
        while (i < n && j < m) {
            best = Math.min(best, Math.abs(a[i] - b[j]));
            if (a[i] < b[j]) j++;
            else i++;
        }
        System.out.println(best);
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

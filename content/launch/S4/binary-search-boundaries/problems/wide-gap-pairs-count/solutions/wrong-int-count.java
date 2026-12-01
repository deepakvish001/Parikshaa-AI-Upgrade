import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the count in an int. With 2 * 10^5 students there can be about 2 * 10^10 pairs, far over
    // 2^31 - 1, and the int wraps around to a wrong (often negative) number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int cnt = 0;
        for (int i = 0; i < n; i++) {
            long need = a[i] + d;
            int lo = i + 1, hi = n - 1, j = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= need) { j = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
            cnt += n - j;
        }
        System.out.println(cnt);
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

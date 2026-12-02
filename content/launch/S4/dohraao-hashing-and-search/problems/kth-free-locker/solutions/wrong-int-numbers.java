import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads the locker numbers and k with nextInt(), out of habit. Numbers above 2^31 - 1
    // (they go up to 10^18) make Integer.parseInt throw, and the program crashes.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        Arrays.sort(t);
        int m = 0;
        int[] d = new int[n];
        for (int i = 0; i < n; i++)
            if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int lo = 0, hi = m - 1, pos = m;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (d[mid] - 1 - mid >= k) {
                    pos = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(k + pos).append('\n');
        }
        System.out.print(out);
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
}

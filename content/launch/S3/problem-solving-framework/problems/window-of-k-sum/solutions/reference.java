import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Sliding window in long: a sum reaches 4*10^14 in size. best starts at the first window.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int k = Integer.parseInt(next());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(next());
        long s = 0;
        for (int i = 0; i < k; i++) s += a[i];
        long best = s;
        int start = 1;                                                         // viz: first
        for (int i = k; i < n; i++) {
            s += a[i] - a[i - k];                                              // viz: slide
            if (s > best) {
                best = s;
                start = i - k + 2;
            }
        }
        System.out.println(best + " " + start);
    }
}

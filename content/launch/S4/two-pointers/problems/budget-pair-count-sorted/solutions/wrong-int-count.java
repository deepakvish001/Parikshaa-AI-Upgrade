import java.io.*;
import java.util.*;

// Mistake: the count is an int. With 2 * 10^5 snacks there can be about 2 * 10^10 pairs, far
// above 2^31 - 1, so the count wraps around and a wrong (even negative) number is printed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        int l = 0, r = n - 1;
        int count = 0;
        while (l < r) {
            if (a[l] + a[r] <= x) {
                count += r - l;
                l++;
            } else {
                r--;
            }
        }
        System.out.println(count);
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

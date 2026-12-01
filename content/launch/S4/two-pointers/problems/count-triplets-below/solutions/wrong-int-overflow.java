import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the times and the count in int. t[i] + t[l] + t[r] is added in int before it
    // is compared with the long x, so 3 times near 10^9 wrap to a negative sum (which looks
    // small), and a count over 2^31 - 1 wraps too.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        Arrays.sort(t);
        int count = 0;
        for (int i = 0; i + 2 < n; i++) {
            int l = i + 1, r = n - 1;
            while (l < r) {
                if (t[i] + t[l] + t[r] < x) {
                    count += r - l;
                    l++;
                } else {
                    r--;
                }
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

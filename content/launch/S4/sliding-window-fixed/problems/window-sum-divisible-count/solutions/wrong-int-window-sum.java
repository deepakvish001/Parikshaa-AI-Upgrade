import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the window total in an int. With days near 10^9 a total of 3 or more days passes
    // 2^31 - 1, wraps around, and the remainder of the wrapped number is wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int m = in.nextInt(), r = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int s = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            s += p[i];
            if (i >= k) s -= p[i - k];
            if (i >= k - 1 && ((s % m) + m) % m == r) count++;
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
}

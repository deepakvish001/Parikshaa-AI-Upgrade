import java.io.*;
import java.util.*;

// Mistake: believes a 0 stone always blocks the path, so it stops at the first 0 before the last
// stone. On 2 0 1 you can jump from stone 1 straight over the 0 to stone 3, but it prints 2.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        int stop = n;
        for (int i = 1; i < n; i++) {
            if (a[i] == 0) { stop = i; break; }
        }
        System.out.println(stop == n ? "YES" : String.valueOf(stop));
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

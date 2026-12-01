import java.io.*;
import java.util.*;

// Mistake: keeps the count in int. With 2 * 10^5 days the count can reach about 2 * 10^10,
// far above 2^31 - 1, and the int wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong(), R = in.nextLong();
        int runR = 0, runL = 0, count = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            runR = (x <= R) ? runR + 1 : 0;
            runL = (x < L) ? runL + 1 : 0;
            count += runR - runL;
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

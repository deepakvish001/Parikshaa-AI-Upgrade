import java.io.*;
import java.util.*;

// Mistake: keeps the running total in an int. 3 spends of 10^9 already pass 2^31 - 1, the total
// wraps around to a large positive number, and the lowest point is missed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int pre = 0, low = 0;
        for (int i = 0; i < n; i++) {
            pre += in.nextInt();
            if (pre < low) low = pre;
        }
        System.out.println(1L - low);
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

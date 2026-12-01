import java.io.*;
import java.util.*;

public class Main {
    static int cheapestTrip(int[] c, int k) {
        int n = c.length;
        int total = 0;  // bug: the total can pass 2147483647 and wrap round
        int[] dq = new int[n];
        int head = 0, tail = 0;
        for (int t = 0; t < n; t++) {
            while (tail > head && c[dq[tail - 1]] >= c[t]) tail--;
            dq[tail++] = t;
            if (dq[head] <= t - k) head++;
            total += c[dq[head]];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(cheapestTrip(c, k));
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

import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest g >= 1 that cannot be weighed.
    static int firstMissing(int n, int[] w) {
        int total = 0;
        for (int x : w) total += x;
        boolean[] can = new boolean[total + 2];
        can[0] = true;
        int top = 0;
        for (int x : w) {
            boolean[] fresh = can.clone();
            for (int d = 0; d <= top; d++) {
                if (can[d]) {
                    fresh[d + x] = true;
                    fresh[Math.abs(d - x)] = true;
                }
            }
            top += x;
            can = fresh;  // viz: weight
        }
        int g = 1;
        while (can[g]) g++;
        return g;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(firstMissing(n, w));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

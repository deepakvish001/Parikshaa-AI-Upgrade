import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest drops that always find the breaking floor.
    static int fewestDrops(int k, int n) {
        if (k == 1) return n;
        long[] reach = new long[k + 1];
        int drops = 0;
        while (reach[k] < n) {
            drops++;
            for (int e = k; e >= 1; e--) {
                reach[e] += reach[e - 1] + 1;  // viz: grow
            }
        }
        return drops;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int n = in.nextInt();
        System.out.println(fewestDrops(k, n));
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

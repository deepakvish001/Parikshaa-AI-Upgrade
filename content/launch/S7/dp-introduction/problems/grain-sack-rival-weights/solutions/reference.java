import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int[] weights, int d) {
        int top = 0;
        for (int w : weights) top = Math.max(top, w);
        long[] money = new long[top + 1];
        long[] best = new long[top + 1];
        for (int w : weights) money[w] += w;
        for (int w = 1; w <= top; w++) {
            long before = w > d ? best[w - d - 1] : 0;
            best[w] = Math.max(best[w - 1], before + money[w]);  // viz: weight
        }
        return best[top];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] weights = new int[n];
        for (int i = 0; i < n; i++) weights[i] = in.nextInt();
        System.out.println(bestEarning(weights, d));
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

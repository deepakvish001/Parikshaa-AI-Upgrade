import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int[] weights) {
        int top = 0;
        for (int w : weights) top = Math.max(top, w);
        long[] money = new long[top + 1];
        long[] best = new long[top + 1];
        for (int w : weights) money[w] += w;
        best[1] = money[1];
        for (int w = 2; w <= top; w++) {
            best[w] = Math.max(best[w - 1], best[w - 2] + money[w]);  // viz: weight
        }
        return best[top];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] weights = new int[in.nextInt()];
        for (int i = 0; i < weights.length; i++) weights[i] = in.nextInt();
        System.out.println(bestEarning(weights));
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

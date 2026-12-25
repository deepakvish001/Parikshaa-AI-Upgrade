import java.io.*;
import java.util.*;

public class Main {
    static int mostStars(int n, int B, int[] price, int[] stars) {
        int top = 0;
        for (int s : stars) top += s;
        long[] low = new long[top + 1];
        Arrays.fill(low, Long.MAX_VALUE / 2);
        low[0] = 0;
        for (int i = 0; i < n; i++) {
            for (int total = top; total >= stars[i]; total--)
                if (low[total - stars[i]] + price[i] < low[total]) low[total] = low[total - stars[i]] + price[i];
            long cheapest = low[stars[i]];  // viz: item
        }
        int best = 0;
        for (int t = 0; t <= top; t++)
            if (low[t] <= B) best = t;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int B = in.nextInt();
        int[] price = new int[n], stars = new int[n];
        for (int i = 0; i < n; i++) {
            price[i] = in.nextInt();
            stars[i] = in.nextInt();
        }
        System.out.println(mostStars(n, B, price, stars));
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

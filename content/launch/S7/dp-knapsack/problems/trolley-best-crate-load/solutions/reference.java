import java.io.*;
import java.util.*;

public class Main {
    static int bestLoad(int n, int W, int[] weight, int[] price) {
        int[] best = new int[W + 1];
        for (int i = 0; i < n; i++) {
            for (int room = W; room >= weight[i]; room--) {
                if (best[room - weight[i]] + price[i] > best[room]) best[room] = best[room - weight[i]] + price[i];
            }
            int top = best[W];  // viz: crate
        }
        return best[W];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int W = in.nextInt();
        int[] weight = new int[n], price = new int[n];
        for (int i = 0; i < n; i++) {
            weight[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        System.out.println(bestLoad(n, W, weight, price));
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

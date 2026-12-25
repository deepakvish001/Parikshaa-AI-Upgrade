import java.io.*;
import java.util.*;

public class Main {
    static int minSlabs(int n) {
        int[] best = new int[n + 1];
        for (int m = 1; m <= n; m++) {
            int low = 5;
            for (int s = 1; s * s <= m; s++) low = Math.min(low, best[m - s * s]);
            best[m] = low + 1;  // viz: fill
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(minSlabs(in.nextInt()));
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

import java.io.*;
import java.util.*;

public class Main {
    static int bestGain(int n, int m, int B, int[] mcost, int[] mgain, int[] owner, int[] acost, int[] again) {
        int[] best = new int[B + 1];
        for (int j = 0; j < n; j++) {
            int base = mcost[j];
            if (base > B) continue;
            int[] take = new int[B - base + 1];
            for (int c = 0; c < take.length; c++) take[c] = best[c] + mgain[j];
            for (int k = 0; k < m; k++) {
                if (owner[k] != j + 1) continue;
                for (int c = take.length - 1; c >= acost[k]; c--)
                    take[c] = Math.max(take[c], take[c - acost[k]] + again[k]);
            }
            for (int c = base; c <= B; c++) best[c] = Math.max(best[c], take[c - base]);
            int now = best[B];  // viz: machine
        }
        return best[B];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int B = in.nextInt();
        int[] mcost = new int[n], mgain = new int[n], owner = new int[m], acost = new int[m], again = new int[m];
        for (int j = 0; j < n; j++) {
            mcost[j] = in.nextInt();
            mgain[j] = in.nextInt();
        }
        for (int k = 0; k < m; k++) {
            owner[k] = in.nextInt();
            acost[k] = in.nextInt();
            again[k] = in.nextInt();
        }
        System.out.println(bestGain(n, m, B, mcost, mgain, owner, acost, again));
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

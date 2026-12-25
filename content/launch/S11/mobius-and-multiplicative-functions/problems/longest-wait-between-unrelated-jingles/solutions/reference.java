import java.io.*;
import java.util.*;

public class Main {
    static int longestWait(int[] beats) {
        int top = 0;
        for (int x : beats) top = Math.max(top, x + 1);
        int[] mu = new int[top];
        int[] count = new int[top];
        int[][] divisors = new int[top][64];
        int[] size = new int[top];
        mu[1] = 1;
        for (int d = 1; d < top; d++) {
            for (int x = 2 * d; x < top; x += d) mu[x] -= mu[d];
            if (mu[d] != 0)
                for (int x = d; x < top; x += d) divisors[x][size[x]++] = d;
        }
        int n = beats.length;
        for (int i = 1; i < n; i++)
            for (int k = 0; k < size[beats[i]]; k++) count[divisors[beats[i]][k]]++;
        int best = 0;
        for (int i = 0; i < n; i++) {
            while (i + best + 1 < n) {
                int total = 0;
                for (int k = 0; k < size[beats[i]]; k++) total += mu[divisors[beats[i]][k]] * count[divisors[beats[i]][k]];
                if (total <= 0) break;
                int gone = beats[i + best + 1];
                for (int k = 0; k < size[gone]; k++) count[divisors[gone][k]]--;  // viz: grow
                best++;
            }
            if (i + best + 1 < n) {
                int gone = beats[i + best + 1];
                for (int k = 0; k < size[gone]; k++) count[divisors[gone][k]]--;  // viz: slide
            }
        }
        return best > 0 ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] beats = new int[n];
        for (int i = 0; i < n; i++) beats[i] = in.nextInt();
        System.out.println(longestWait(beats));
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
